import { cartService } from "@/services/cart.service";
import {
  buildAddToCartPayload,
  buildRemoveFromCartPayload,
  buildUpdateCartQuantityPayload,
} from "@/lib/cart/cart-payload";
import {
  createOptimisticCartLine,
  findCartLineForMutation,
} from "@/lib/cart/cart-optimistic";
import {
  CartListApiResponse,
  CartListData,
  CartState,
} from "@/types/cart";
import type { MenuItem } from "@/types/menu";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { RootState } from "../store";

const initialState: CartState = {
  items: [],
  couponData: {},
  status: "idle",
  mutatingItemIds: [],
};

export const fetchCart = createAsyncThunk("cart/fetchCart", async () => {
  const response = await cartService.getCart();
  const body = response.data as CartListApiResponse;
  return body.data;
});

export const addMenuItemToCart = createAsyncThunk(
  "cart/addMenuItemToCart",
  async (
    arg: MenuItem | { menuItem: MenuItem; modGroups?: unknown[] },
    { getState, dispatch },
  ) => {
    const menuItem = "menuItem" in arg ? arg.menuItem : arg;
    const modGroups = "menuItem" in arg ? (arg.modGroups ?? []) : [];
    const state = getState() as RootState;
    const existing = findCartLineForMutation(state.cart, menuItem, modGroups);

    try {
      if (existing) {
        const payload = buildUpdateCartQuantityPayload(existing, true, 1);
        await cartService.updateCartQuantity(payload);
        return {
          type: "increment" as const,
          menuItemId: menuItem._id,
          cartLineId: existing._id,
        };
      }

      const payload = buildAddToCartPayload(menuItem, undefined, modGroups);
      await cartService.addToCart(payload);
      return {
        type: "add" as const,
        menuItem,
        modGroups,
      };
    } catch (error) {
      await dispatch(fetchCart());
      throw error;
    }
  },
);

export const increaseCartItem = createAsyncThunk(
  "cart/increaseCartItem",
  async (menuItem: MenuItem, { getState, dispatch }) => {
    const state = getState() as RootState;
    const existing = findCartLineForMutation(state.cart, menuItem);

    if (!existing) {
      await dispatch(addMenuItemToCart(menuItem));
      return { type: "delegated" as const };
    }

    try {
      const payload = buildUpdateCartQuantityPayload(existing, true, 1);
      await cartService.updateCartQuantity(payload);
      return {
        type: "increment" as const,
        menuItemId: menuItem._id,
        cartLineId: existing._id,
      };
    } catch (error) {
      await dispatch(fetchCart());
      throw error;
    }
  },
);

export const decreaseCartItem = createAsyncThunk(
  "cart/decreaseCartItem",
  async (menuItem: MenuItem, { getState, dispatch }) => {
    const state = getState() as RootState;
    const existing = findCartLineForMutation(state.cart, menuItem);

    if (!existing) return { type: "noop" as const };

    try {
      if (existing.quantity <= 1) {
        const payload = buildRemoveFromCartPayload(existing, 1);
        await cartService.removeFromCart(payload);
        return {
          type: "remove" as const,
          cartLineId: existing._id,
          menuItemId: menuItem._id,
        };
      }

      const payload = buildUpdateCartQuantityPayload(existing, false, 1);
      await cartService.updateCartQuantity(payload);
      return {
        type: "decrement" as const,
        cartLineId: existing._id,
        menuItemId: menuItem._id,
      };
    } catch (error) {
      await dispatch(fetchCart());
      throw error;
    }
  },
);

export const removeCartLine = createAsyncThunk(
  "cart/removeCartLine",
  async (cartLineId: string, { getState, dispatch }) => {
    const state = getState() as RootState;
    const cartLine = state.cart.items.find((item) => item._id === cartLineId);

    if (!cartLine) {
      return { type: "noop" as const, menuItemId: null };
    }

    const menuItemId = cartLine.itemDetails._id;

    try {
      const payload = buildRemoveFromCartPayload(cartLine);
      await cartService.removeFromCart(payload);
      return {
        type: "remove" as const,
        cartLineId,
        menuItemId,
      };
    } catch (error) {
      await dispatch(fetchCart());
      throw error;
    }
  },
);

const mutationThunks = [
  addMenuItemToCart,
  increaseCartItem,
  decreaseCartItem,
] as const;

function applyCartMutation(
  state: CartState,
  action: {
    type: "increment" | "decrement" | "remove" | "add" | "delegated" | "noop";
    cartLineId?: string;
    menuItem?: MenuItem;
    modGroups?: unknown[];
  },
) {
  if (action.type === "noop" || action.type === "delegated") {
    return;
  }

  if (action.type === "increment") {
    const line = state.items.find((item) => item._id === action.cartLineId);
    if (line) line.quantity += 1;
    return;
  }

  if (action.type === "decrement") {
    const line = state.items.find((item) => item._id === action.cartLineId);
    if (line) line.quantity = Math.max(0, line.quantity - 1);
    return;
  }

  if (action.type === "remove" && action.cartLineId) {
    state.items = state.items.filter((item) => item._id !== action.cartLineId);
    return;
  }

  if (action.type === "add" && action.menuItem) {
    const existing = findCartLineForMutation(
      state,
      action.menuItem,
      action.modGroups ?? [],
    );

    if (existing) {
      existing.quantity += 1;
      return;
    }

    state.items.push(
      createOptimisticCartLine(action.menuItem, action.modGroups ?? []),
    );
  }
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    clearCart(state: CartState) {
      state.items = [];
      state.couponData = {};
      state.status = "idle";
      state.mutatingItemIds = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCart.pending, (state: CartState) => {
      state.status = "loading";
    });
    builder.addCase(
      fetchCart.fulfilled,
      (state: CartState, action: PayloadAction<CartListData>) => {
        state.status = "succeeded";
        state.items = action.payload.data ?? [];
        state.couponData = action.payload.couponData ?? {};
      },
    );
    builder.addCase(fetchCart.rejected, (state: CartState) => {
      state.status = "error";
      state.items = [];
      state.couponData = {};
    });

    mutationThunks.forEach((thunk) => {
      builder
        .addCase(thunk.pending, (state, action) => {
          const menuItemId = getMenuItemIdFromThunkArg(action.meta.arg);
          if (menuItemId && !state.mutatingItemIds.includes(menuItemId)) {
            state.mutatingItemIds.push(menuItemId);
          }
        })
        .addCase(thunk.fulfilled, (state, action) => {
          const menuItemId = getMenuItemIdFromThunkArg(action.meta.arg);
          if (menuItemId) {
            state.mutatingItemIds = state.mutatingItemIds.filter(
              (id) => id !== menuItemId,
            );
          }

          if (action.payload && typeof action.payload === "object") {
            applyCartMutation(state, action.payload);
          }
        })
        .addCase(thunk.rejected, (state, action) => {
          const menuItemId = getMenuItemIdFromThunkArg(action.meta.arg);
          if (menuItemId) {
            state.mutatingItemIds = state.mutatingItemIds.filter(
              (id) => id !== menuItemId,
            );
          }
        });
    });

    builder
      .addCase(removeCartLine.pending, (state, action) => {
        const cartLineId = action.meta.arg as string;
        const cartLine = state.items.find((item) => item._id === cartLineId);
        const menuItemId = cartLine?.itemDetails._id;
        if (menuItemId && !state.mutatingItemIds.includes(menuItemId)) {
          state.mutatingItemIds.push(menuItemId);
        }
      })
      .addCase(removeCartLine.fulfilled, (state, action) => {
        const menuItemId = action.payload?.menuItemId;
        if (menuItemId) {
          state.mutatingItemIds = state.mutatingItemIds.filter(
            (id) => id !== menuItemId,
          );
        }

        if (action.payload?.type === "remove" && action.payload.cartLineId) {
          state.items = state.items.filter(
            (item) => item._id !== action.payload.cartLineId,
          );
        }
      })
      .addCase(removeCartLine.rejected, (state, action) => {
        const cartLineId = action.meta.arg as string;
        const cartLine = state.items.find((item) => item._id === cartLineId);
        const menuItemId = cartLine?.itemDetails._id;
        if (menuItemId) {
          state.mutatingItemIds = state.mutatingItemIds.filter(
            (id) => id !== menuItemId,
          );
        }
      });
  },
});

function getMenuItemIdFromThunkArg(arg: unknown) {
  if (typeof arg === "string") return null;
  if (arg && typeof arg === "object") {
    if (
      "menuItem" in arg &&
      arg.menuItem &&
      typeof arg.menuItem === "object" &&
      "_id" in arg.menuItem
    ) {
      return String((arg.menuItem as MenuItem)._id);
    }
    if ("_id" in arg) {
      return String((arg as MenuItem)._id);
    }
  }
  return null;
}

export const { clearCart } = cartSlice.actions;
export default cartSlice.reducer;

export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartCount = (state: RootState) =>
  state.cart.items.reduce((acc, item) => acc + item.quantity, 0);

export const selectCartLineByMenuItemId = (state: RootState, menuItemId: string) =>
  state.cart.items.find(
    (item) =>
      item.itemDetails._id === menuItemId || item.itemId === menuItemId,
  );

export const selectIsCartItemMutating = (
  state: RootState,
  menuItemId: string,
) => state.cart.mutatingItemIds.includes(menuItemId);

export const selectCartSubtotal = (state: RootState) =>
  state.cart.items.reduce(
    (sum, item) => sum + item.itemDetails.price * item.quantity,
    0,
  );

import { ExploreMenuOnHomeProps } from "@/types/menu";
import MenuTabs from "./MenuTabs";

export default function ExploreMenuHeader({ menus }: ExploreMenuOnHomeProps) {
  return (
    <section className="sticky top-[var(--app-header-height)] z-30 -mx-4 bg-[#f6efe5] px-4 pb-4 pt-2 shadow-[0_8px_12px_-10px_rgba(0,0,0,0.15)] sm:mx-0 sm:px-0">
      <MenuTabs menus={menus} />
    </section>
  );
}

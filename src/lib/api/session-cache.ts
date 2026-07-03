import { getSession } from "next-auth/react";

const SESSION_CACHE_TTL_MS = 5_000;

let cachedAccessToken: string | undefined;
let cacheExpiresAt = 0;
let inFlightSession: Promise<string | undefined> | null = null;

export function invalidateAccessTokenCache() {
  cachedAccessToken = undefined;
  cacheExpiresAt = 0;
  inFlightSession = null;
}

export async function getCachedAccessToken(): Promise<string | undefined> {
  const now = Date.now();

  if (now < cacheExpiresAt) {
    return cachedAccessToken;
  }

  if (inFlightSession) {
    return inFlightSession;
  }

  inFlightSession = getSession()
    .then((session) => {
      cachedAccessToken = session?.accessToken;
      cacheExpiresAt = Date.now() + SESSION_CACHE_TTL_MS;
      return cachedAccessToken;
    })
    .finally(() => {
      inFlightSession = null;
    });

  return inFlightSession;
}

import { base } from "viem/chains"

import { isSupportedChainId } from "@/lib/web3"
import { SupportedChainId } from "@/types/web3"

export const DEMO_COOKIE = "demo"

/** Keep demo mode across refreshes and soft navigations. */
const DEMO_COOKIE_MAX_AGE = 60 * 60 * 24 * 30

/** Cookie header segment for `demo=<chainId>`. Name must match DEMO_COOKIE. */
const DEMO_COOKIE_PATTERN = /(?:^|;\s*)demo=([^;]*)/

export type DemoCookieState = {
  isDemoMode: boolean
  demoChainId: SupportedChainId
}

export const DEFAULT_DEMO_COOKIE_STATE: DemoCookieState = {
  isDemoMode: false,
  demoChainId: base.id,
}

export function parseDemoCookie(
  cookieHeader: string | null | undefined
): DemoCookieState {
  if (!cookieHeader) return DEFAULT_DEMO_COOKIE_STATE

  const raw = cookieHeader.match(DEMO_COOKIE_PATTERN)?.[1]
  if (!raw) return DEFAULT_DEMO_COOKIE_STATE

  const chainId = Number(raw)
  if (!isSupportedChainId(chainId)) return DEFAULT_DEMO_COOKIE_STATE

  return { isDemoMode: true, demoChainId: chainId }
}

export function writeDemoCookie(chainId: SupportedChainId): void {
  if (typeof document === "undefined") return

  document.cookie = `${DEMO_COOKIE}=${chainId}; path=/; max-age=${DEMO_COOKIE_MAX_AGE}; SameSite=Lax`
}

export function clearDemoCookie(): void {
  if (typeof document === "undefined") return

  document.cookie = `${DEMO_COOKIE}=; path=/; max-age=0; SameSite=Lax`
}

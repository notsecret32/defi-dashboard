import { AppSession, SessionCapabilities } from "@/types/session"
import { CHAIN_CONFIG, ChainConfig, SupportedChainId } from "@/types/web3"
import { isSupportedChainId } from "./web3"
import { DEMO_ADDRESS } from "@/constants/web3"

export function resolveSession({
  address,
  chainId,
  isConnected,
  status,
  isDemoMode,
  demoChainId,
}: {
  address?: `0x${string}`
  chainId?: number
  isConnected: boolean
  status: "connected" | "connecting" | "reconnecting" | "disconnected"
  isDemoMode: boolean
  demoChainId: SupportedChainId
}): AppSession {
  if (isConnected && address) {
    if (chainId === undefined) {
      return { kind: "reconnecting" }
    }

    if (!isSupportedChainId(chainId)) {
      return {
        kind: "wallet",
        tier: "unsupported",
        address,
        chainId,
      }
    }

    return {
      kind: "wallet",
      tier: CHAIN_CONFIG[chainId].tier,
      address,
      chainId,
    }
  }

  // Demo before connecting/reconnecting: wagmi often reports reconnecting on
  // mount while it checks storage — that must not hide an intentional demo.
  if (isDemoMode) {
    return {
      kind: "demo",
      address: DEMO_ADDRESS,
      chainId: demoChainId,
    }
  }

  if (status === "connecting" || status === "reconnecting") {
    return { kind: status }
  }

  return { kind: "disconnected" }
}

export function resolveChain(session: AppSession): ChainConfig | null {
  if (session.kind === "demo") {
    return CHAIN_CONFIG[session.chainId]
  }

  if (session.kind === "wallet" && session.tier !== "unsupported") {
    return CHAIN_CONFIG[session.chainId]
  }

  return null
}

export function resolveCapabilities(
  session: AppSession,
  chain: ChainConfig | null
): SessionCapabilities {
  const isWallet = session.kind === "wallet"
  const isSupportedWallet = isWallet && session.tier !== "unsupported"

  return {
    canRead: (session.kind === "demo" || isSupportedWallet) && chain !== null,
    // Demo cannot sign; unsupported chains must switch first.
    canSwap: isSupportedWallet && chain !== null,
    isDemo: session.kind === "demo",
    usesRealFunds: isWallet && session.tier === "mainnet",
    needsNetworkSwitch: isWallet && session.tier === "unsupported",
  }
}

export function resolveCacheScope(session: AppSession): string {
  if (
    session.kind === "disconnected" ||
    session.kind === "connecting" ||
    session.kind === "reconnecting"
  ) {
    return session.kind
  }

  return `${session.kind}:${session.chainId}:${session.address.toLowerCase()}`
}

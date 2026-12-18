import { useSession } from "@/providers/session-provider"
import { SupportedChainId } from "@/types/web3"

export type ActiveAccount = {
  address: `0x${string}`
  chainId: SupportedChainId
  isDemo: boolean
}

/**
 * One place that decides which address the rest of the app reads.
 * Real wallet wins; otherwise the public demo wallet.
 */
export function useActiveAddress(): ActiveAccount | null {
  const { session } = useSession()

  if (session.kind === "demo") {
    return {
      address: session.address,
      chainId: session.chainId,
      isDemo: true,
    }
  }

  if (session.kind === "wallet" && session.tier !== "unsupported") {
    return {
      address: session.address,
      chainId: session.chainId,
      isDemo: false,
    }
  }

  return null
}

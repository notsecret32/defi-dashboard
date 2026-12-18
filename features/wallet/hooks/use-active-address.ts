import { useSession } from "@/providers/session-provider"
import { SupportedChainId } from "@/types/web3"

export type ActiveAccount = {
  address: `0x${string}`
  chainId: SupportedChainId
  isDemo: boolean
}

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

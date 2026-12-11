import { SupportedChainId } from "@/types/web3"

export type AppSession =
  | { kind: "disconnected" }
  | { kind: "connecting" }
  | { kind: "reconnecting" }
  | { kind: "demo"; address: `0x${string}`; chainId: SupportedChainId }
  | {
      kind: "wallet"
      tier: "testnet" | "mainnet"
      address: `0x${string}`
      chainId: SupportedChainId
    }
  | {
      kind: "wallet"
      tier: "unsupported"
      address: `0x${string}`
      chainId: number
    }

export type SessionCapabilities = {
  canRead: boolean
  canSwap: boolean
  isDemo: boolean
  usesRealFunds: boolean
  needsNetworkSwitch: boolean
}

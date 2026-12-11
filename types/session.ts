import { SupportedChainId } from "@/types/web3"

export type AppSession =
  | { kind: "disconnected" }
  | { kind: "demo"; address: `0x${string}`; chainId: SupportedChainId }
  | {
      kind: "wallet"
      tier: "testnet"
      address: `0x${string}`
      chainId: SupportedChainId
    }
  | {
      kind: "wallet"
      tier: "mainnet"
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
  canReadData: boolean
  canSwap: boolean
  isSimulated: boolean
  usesRealFunds: boolean
  needsNetworkSwitch: boolean
}

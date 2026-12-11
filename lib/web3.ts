import { CHAIN_CONFIG, SupportedChainId, TokenBalances } from "@/types/web3"
import { arbitrum, base, sepolia } from "viem/chains"

export function isSupportedChainId(
  chainId?: number
): chainId is SupportedChainId {
  return chainId !== undefined && chainId in CHAIN_CONFIG
}

export function createDemoBalances(): Record<SupportedChainId, TokenBalances> {
  return {
    [arbitrum.id]: { ETH: 1.4, USDC: 2800 },
    [base.id]: { ETH: 2.1, USDC: 4200 },
    [sepolia.id]: { ETH: 0.5, USDC: 500 },
  }
}

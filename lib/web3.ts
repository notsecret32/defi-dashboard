import { CHAIN_CONFIG, SupportedChainId } from "@/types/web3"

export function isSupportedChainId(
  chainId?: number
): chainId is SupportedChainId {
  return chainId !== undefined && chainId in CHAIN_CONFIG
}

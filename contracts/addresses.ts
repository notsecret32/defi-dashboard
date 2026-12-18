import { SupportedChainId } from "@/types/web3"

export type StakingDeployment = {
  token: `0x${string}`
  pool: `0x${string}`
}

/**
 * Fill this after deploying `contracts/solidity/DashboardStaking.sol` to Sepolia.
 * Other chains stay empty: staking and the faucet only exist on the testnet.
 */
export const STAKING_BY_CHAIN: Partial<
  Record<SupportedChainId, StakingDeployment>
> = {
  // [sepolia.id]: { token: "0x...", pool: "0x..." },
}

export function getStaking(chainId?: number): StakingDeployment | null {
  if (chainId === undefined) return null
  return STAKING_BY_CHAIN[chainId as SupportedChainId] ?? null
}

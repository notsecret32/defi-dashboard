import { sepolia } from "viem/chains"

import { SupportedChainId } from "@/types/web3"

export type StakingDeployment = {
  token: `0x${string}`
  pool: `0x${string}`
}

/** Sepolia-only. Other chains have no faucet or staking pool. */
export const STAKING_BY_CHAIN: Partial<
  Record<SupportedChainId, StakingDeployment>
> = {
  [sepolia.id]: {
    token: "0xBa8bdD0C3eFbf7F12777AC240D985203BBa15f6a",
    pool: "0xAAD6fFF6174a6a9bd9E831163b608808f156e7d8",
  },
}

export function getStaking(chainId?: number): StakingDeployment | null {
  if (chainId === undefined) return null
  return STAKING_BY_CHAIN[chainId as SupportedChainId] ?? null
}

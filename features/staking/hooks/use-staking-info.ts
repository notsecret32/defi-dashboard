"use client"

import { useReadContract, useReadContracts } from "wagmi"

import { erc20Abi } from "@/contracts/abi/erc20"
import { stakingAbi } from "@/contracts/abi/staking"
import { getStaking } from "@/contracts/addresses"
import { useActiveAddress } from "@/features/wallet/hooks/use-active-address"

const ZERO = "0x0000000000000000000000000000000000000000" as const

export function useStakingInfo() {
  const account = useActiveAddress()
  const deployment = getStaking(account?.chainId)
  const enabled = Boolean(account && deployment)

  const reads = useReadContracts({
    contracts: [
      {
        address: deployment?.pool ?? ZERO,
        abi: stakingAbi,
        functionName: "apyBps",
        chainId: account?.chainId,
      },
      {
        address: deployment?.pool ?? ZERO,
        abi: stakingAbi,
        functionName: "staked",
        args: [account?.address ?? ZERO],
        chainId: account?.chainId,
      },
      {
        address: deployment?.pool ?? ZERO,
        abi: stakingAbi,
        functionName: "pendingReward",
        args: [account?.address ?? ZERO],
        chainId: account?.chainId,
      },
    ],
    query: { enabled },
  })

  const walletBalance = useReadContract({
    address: deployment?.token,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: account ? [account.address] : undefined,
    chainId: account?.chainId,
    query: { enabled },
  })

  const allowance = useReadContract({
    address: deployment?.token,
    abi: erc20Abi,
    functionName: "allowance",
    args:
      account && deployment ? [account.address, deployment.pool] : undefined,
    chainId: account?.chainId,
    query: { enabled },
  })

  const [apy, staked, reward] = reads.data ?? []

  return {
    account,
    deployment,
    apyBps: apy?.status === "success" ? apy.result : 0n,
    staked: staked?.status === "success" ? staked.result : 0n,
    reward: reward?.status === "success" ? reward.result : 0n,
    walletBalance: walletBalance.data ?? 0n,
    allowance: allowance.data ?? 0n,
    isPending: enabled && reads.isPending,
    isMissing: account !== null && deployment === null,
  }
}

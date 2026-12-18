"use client"

import { useReadContract } from "wagmi"

import { erc20Abi } from "@/contracts/abi/erc20"
import { stakingAbi } from "@/contracts/abi/staking"
import { getStaking } from "@/contracts/addresses"
import { useActiveAddress } from "@/features/wallet/hooks/use-active-address"

export function useStakingInfo() {
  const account = useActiveAddress()
  const deployment = getStaking(account?.chainId)
  const enabled = Boolean(account && deployment)

  const apy = useReadContract({
    address: deployment?.pool,
    abi: stakingAbi,
    functionName: "apyBps",
    chainId: account?.chainId,
    query: { enabled },
  })
  const staked = useReadContract({
    address: deployment?.pool,
    abi: stakingAbi,
    functionName: "staked",
    args: account ? [account.address] : undefined,
    chainId: account?.chainId,
    query: { enabled },
  })
  const reward = useReadContract({
    address: deployment?.pool,
    abi: stakingAbi,
    functionName: "pendingReward",
    args: account ? [account.address] : undefined,
    chainId: account?.chainId,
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

  return {
    account,
    deployment,
    apyBps: apy.data ?? 0n,
    staked: staked.data ?? 0n,
    reward: reward.data ?? 0n,
    walletBalance: walletBalance.data ?? 0n,
    allowance: allowance.data ?? 0n,
    isPending: enabled && (apy.isPending || staked.isPending),
  }
}

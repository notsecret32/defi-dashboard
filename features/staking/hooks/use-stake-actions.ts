"use client"

import { useWriteContract } from "wagmi"

import { erc20Abi } from "@/contracts/abi/erc20"
import { stakingAbi } from "@/contracts/abi/staking"
import { getStaking } from "@/contracts/addresses"
import { useTrackedTx } from "@/features/wallet/hooks/use-tracked-tx"
import { useSession } from "@/providers/session-provider"

export function useStakeActions() {
  const { chain } = useSession()
  const deployment = getStaking(chain?.id)
  const { send, pending } = useTrackedTx()
  const { mutateAsync } = useWriteContract()

  const write = (
    description: string,
    args: Parameters<typeof mutateAsync>[0]
  ) => {
    if (!chain) return
    return send(description, () => mutateAsync({ ...args, chainId: chain.id }))
  }

  return {
    pending,
    deployment,
    approve: (amount: bigint) => {
      if (!deployment) return
      return write("Allow the pool to spend your test tokens.", {
        address: deployment.token,
        abi: erc20Abi,
        functionName: "approve",
        args: [deployment.pool, amount],
      })
    },
    stake: (amount: bigint) => {
      if (!deployment) return
      return write("Stake tokens into the pool.", {
        address: deployment.pool,
        abi: stakingAbi,
        functionName: "stake",
        args: [amount],
      })
    },
    unstake: (amount: bigint) => {
      if (!deployment) return
      return write("Withdraw tokens from the pool.", {
        address: deployment.pool,
        abi: stakingAbi,
        functionName: "unstake",
        args: [amount],
      })
    },
    claim: () => {
      if (!deployment) return
      return write("Claim the accrued reward.", {
        address: deployment.pool,
        abi: stakingAbi,
        functionName: "claim",
      })
    },
    mint: () => {
      if (!deployment) return
      return write("Mint 1000 test tokens to your wallet.", {
        address: deployment.token,
        abi: erc20Abi,
        functionName: "mint",
      })
    },
  }
}

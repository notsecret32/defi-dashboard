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
    args: Parameters<typeof mutateAsync>[0],
    success?: string
  ) => {
    if (!chain) return
    return send(
      description,
      () => mutateAsync({ ...args, chainId: chain.id }),
      { success }
    )
  }

  return {
    pending,
    deployment,
    approve: (amount: bigint) => {
      if (!deployment) return
      return write(
        "Allow the pool to spend your test tokens.",
        {
          address: deployment.token,
          abi: erc20Abi,
          functionName: "approve",
          args: [deployment.pool, amount],
        },
        "Approved. Press Stake to lock the tokens."
      )
    },
    stake: (amount: bigint) => {
      if (!deployment) return
      return write(
        "Stake tokens into the pool.",
        {
          address: deployment.pool,
          abi: stakingAbi,
          functionName: "stake",
          args: [amount],
        },
        "Staked. Rewards accrue in the pool until you claim them."
      )
    },
    unstake: (amount: bigint) => {
      if (!deployment) return
      return write(
        "Withdraw tokens from the pool.",
        {
          address: deployment.pool,
          abi: stakingAbi,
          functionName: "unstake",
          args: [amount],
        },
        "Unstaked. DTT is back in your wallet."
      )
    },
    claim: () => {
      if (!deployment) return
      return write(
        "Claim the accrued reward.",
        {
          address: deployment.pool,
          abi: stakingAbi,
          functionName: "claim",
        },
        "Reward claimed."
      )
    },
    mint: () => {
      if (!deployment) return
      return write(
        "Mint 1,000 DTT test tokens to your wallet. This does not cost real money, only Sepolia gas.",
        {
          address: deployment.token,
          abi: erc20Abi,
          functionName: "mint",
        },
        "1,000 DTT added. Enter an amount below and press Stake."
      )
    },
  }
}

"use client"

import { useEffect, useRef, useState } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { useWaitForTransactionReceipt, useWriteContract } from "wagmi"

import { erc20Abi } from "@/contracts/abi/erc20"
import { stakingAbi } from "@/contracts/abi/staking"
import { StakingDeployment } from "@/contracts/addresses"
import { useToast } from "@/components/toast-provider"
import { getTxErrorMessage } from "@/lib/tx-error"
import { ChainConfig } from "@/types/web3"

type Action = "approve" | "stake" | "unstake" | "claim" | "mint"

export function useStakeActions(
  deployment: StakingDeployment | null,
  chain: ChainConfig | null
) {
  const { push } = useToast()
  const queryClient = useQueryClient()
  const { mutateAsync, isPending } = useWriteContract()
  const [hash, setHash] = useState<`0x${string}`>()
  const [action, setAction] = useState<Action>("stake")
  const seen = useRef<string | null>(null)
  const receipt = useWaitForTransactionReceipt({ hash })

  useEffect(() => {
    if (!hash || !receipt.isSuccess || seen.current === hash) return
    seen.current = hash
    push({
      title: "Transaction confirmed",
      href: chain ? `${chain.explorerBaseUrl}/tx/${hash}` : undefined,
      tone: "success",
    })
    void queryClient.invalidateQueries()
  }, [chain, hash, push, queryClient, receipt.isSuccess])

  useEffect(() => {
    if (!hash || !receipt.isError || seen.current === `error:${hash}`) return
    seen.current = `error:${hash}`
    push({
      title: "Transaction failed",
      description: getTxErrorMessage(receipt.error),
      tone: "error",
    })
  }, [hash, push, receipt.error, receipt.isError])

  const send = async (next: Action, write: () => Promise<`0x${string}`>) => {
    if (!deployment || !chain) return
    setAction(next)
    push({
      title: "Waiting for signature",
      description: signatureCopy(next),
    })
    try {
      const txHash = await write()
      setHash(txHash)
      push({
        title: "Transaction in the network",
        href: `${chain.explorerBaseUrl}/tx/${txHash}`,
      })
    } catch (error) {
      push({
        title: "Transaction cancelled",
        description: getTxErrorMessage(error),
        tone: "error",
      })
    }
  }

  return {
    isPending,
    action,
    approve: (amount: bigint) =>
      send("approve", () =>
        mutateAsync({
          address: deployment!.token,
          abi: erc20Abi,
          functionName: "approve",
          args: [deployment!.pool, amount],
          chainId: chain!.id,
        })
      ),
    stake: (amount: bigint) =>
      send("stake", () =>
        mutateAsync({
          address: deployment!.pool,
          abi: stakingAbi,
          functionName: "stake",
          args: [amount],
          chainId: chain!.id,
        })
      ),
    unstake: (amount: bigint) =>
      send("unstake", () =>
        mutateAsync({
          address: deployment!.pool,
          abi: stakingAbi,
          functionName: "unstake",
          args: [amount],
          chainId: chain!.id,
        })
      ),
    claim: () =>
      send("claim", () =>
        mutateAsync({
          address: deployment!.pool,
          abi: stakingAbi,
          functionName: "claim",
          chainId: chain!.id,
        })
      ),
    mint: () =>
      send("mint", () =>
        mutateAsync({
          address: deployment!.token,
          abi: erc20Abi,
          functionName: "mint",
          chainId: chain!.id,
        })
      ),
  }
}

function signatureCopy(action: Action) {
  if (action === "approve") return "Allow the pool to move your test tokens."
  if (action === "mint") return "Mint 1000 test tokens to your wallet."
  if (action === "claim") return "Claim the accrued reward."
  if (action === "unstake") return "Withdraw tokens from the pool."
  return "Stake tokens into the pool."
}

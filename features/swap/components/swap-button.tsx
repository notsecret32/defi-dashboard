"use client"

import { useEffect, useRef, useState } from "react"
import { useQueryClient } from "@tanstack/react-query"
import {
  useSendTransaction,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi"

import { erc20Abi } from "@/contracts/abi/erc20"
import { AppToken } from "@/contracts/tokens"
import { SwapQuote } from "@/features/swap/services/lifi"
import { useTokenAllowance } from "@/features/swap/hooks/use-token-allowance"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/toast-provider"
import { getTxErrorMessage } from "@/lib/tx-error"
import { ChainConfig } from "@/types/web3"

type SwapButtonProps = {
  chain: ChainConfig | null
  owner?: `0x${string}`
  from?: AppToken
  amount: bigint | null
  quote?: SwapQuote
  isQuoteLoading: boolean
  canSign: boolean
  isDemo: boolean
}

export function SwapButton({
  chain,
  owner,
  from,
  amount,
  quote,
  isQuoteLoading,
  canSign,
  isDemo,
}: SwapButtonProps) {
  const { push } = useToast()
  const queryClient = useQueryClient()
  const { mutateAsync: writeContract, isPending: isApproving } =
    useWriteContract()
  const { mutateAsync: sendTransaction, isPending: isSending } =
    useSendTransaction()
  const [hash, setHash] = useState<`0x${string}`>()
  const [label, setLabel] = useState<"Approval" | "Swap">("Swap")
  const submitted = useRef<string | null>(null)
  const confirmed = useRef<string | null>(null)
  const receipt = useWaitForTransactionReceipt({ hash })

  const allowance = useTokenAllowance({
    token: from?.address,
    owner,
    spender: quote?.approvalAddress,
    chainId: chain?.id,
  })

  const needsApproval =
    from?.address != null &&
    amount != null &&
    amount > 0n &&
    allowance.allowance < amount

  useEffect(() => {
    if (!hash || submitted.current === hash) return
    submitted.current = hash
    push({
      title: "Transaction in the network",
      description: `${label} was sent. Waiting for the block.`,
      href: chain ? `${chain.explorerBaseUrl}/tx/${hash}` : undefined,
    })
  }, [chain, hash, label, push])

  useEffect(() => {
    if (!hash || !receipt.isSuccess || confirmed.current === hash) return
    confirmed.current = hash
    push({
      title: `${label} confirmed`,
      href: chain ? `${chain.explorerBaseUrl}/tx/${hash}` : undefined,
      tone: "success",
    })
    void queryClient.invalidateQueries()
  }, [chain, hash, label, push, queryClient, receipt.isSuccess])

  useEffect(() => {
    if (!hash || !receipt.isError || confirmed.current === `error:${hash}`)
      return
    confirmed.current = `error:${hash}`
    push({
      title: "Transaction failed",
      description: getTxErrorMessage(receipt.error),
      tone: "error",
    })
  }, [hash, push, receipt.error, receipt.isError])

  const run = async (action: "approve" | "swap") => {
    if (!chain || !from || !owner || !quote || amount == null) return

    push({
      title: "Waiting for signature",
      description:
        action === "approve"
          ? "Approve the router, then you can swap."
          : "Confirm the swap in your wallet.",
    })

    try {
      const next =
        action === "approve"
          ? await writeContract({
              address: from.address as `0x${string}`,
              abi: erc20Abi,
              functionName: "approve",
              args: [quote.approvalAddress as `0x${string}`, amount],
              chainId: chain.id,
            })
          : await sendTransaction({
              to: quote.transactionRequest.to,
              data: quote.transactionRequest.data,
              value: quote.transactionRequest.value,
              chainId: chain.id,
            })

      setLabel(action === "approve" ? "Approval" : "Swap")
      setHash(next)
    } catch (error) {
      push({
        title: action === "approve" ? "Approval failed" : "Swap failed",
        description: getTxErrorMessage(error),
        tone: "error",
      })
    }
  }

  const disabled =
    !canSign ||
    isQuoteLoading ||
    !quote ||
    isApproving ||
    isSending ||
    allowance.isPending

  let text = "Swap"
  if (isDemo) text = "Connect wallet to swap"
  else if (!canSign) text = "Switch network"
  else if (amount == null || amount === 0n) text = "Enter an amount"
  else if (isQuoteLoading) text = "Finding route"
  else if (!quote) text = "No route"
  else if (needsApproval) text = "1. Approve"
  else if (from?.address) text = "2. Swap"
  else text = "Swap"

  return (
    <Button
      type="button"
      size="lg"
      loading={isApproving || isSending}
      disabled={disabled || amount == null || amount === 0n}
      className="h-16 w-full text-base font-semibold tracking-wider uppercase"
      onClick={() => run(needsApproval ? "approve" : "swap")}
    >
      {text}
    </Button>
  )
}

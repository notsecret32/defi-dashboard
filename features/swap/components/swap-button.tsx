"use client"

import { useSendTransaction, useWriteContract } from "wagmi"

import { Button } from "@/components/ui/button"
import { erc20Abi } from "@/contracts/abi/erc20"
import { AppToken } from "@/contracts/tokens"
import { SwapQuote } from "@/features/swap/services/lifi"
import { useTokenAllowance } from "@/features/swap/hooks/use-token-allowance"
import { useTrackedTx } from "@/features/wallet/hooks/use-tracked-tx"

type SwapButtonProps = {
  owner?: `0x${string}`
  from?: AppToken
  amount: bigint | null
  quote?: SwapQuote
  isQuoteLoading: boolean
  canSign: boolean
  isDemo: boolean
  chainId?: number
}

export function SwapButton({
  owner,
  from,
  amount,
  quote,
  isQuoteLoading,
  canSign,
  isDemo,
  chainId,
}: SwapButtonProps) {
  const { send, pending } = useTrackedTx()
  const { mutateAsync: writeContract } = useWriteContract()
  const { mutateAsync: sendTransaction } = useSendTransaction()
  const allowance = useTokenAllowance({
    token: from?.address,
    owner,
    spender: quote?.approvalAddress,
    chainId,
  })

  const needsApproval =
    Boolean(from?.address) &&
    amount != null &&
    amount > 0n &&
    allowance.allowance < amount

  const onClick = () => {
    if (!from || !quote || !chainId || amount == null) return

    if (needsApproval && from.address && quote.approvalAddress) {
      return send("Approve the router, then you can swap.", () =>
        writeContract({
          address: from.address!,
          abi: erc20Abi,
          functionName: "approve",
          args: [quote.approvalAddress!, amount],
          chainId,
        })
      )
    }

    return send("Confirm the swap in your wallet.", () =>
      sendTransaction({
        to: quote.transactionRequest.to,
        data: quote.transactionRequest.data,
        value: quote.transactionRequest.value,
        chainId,
      })
    )
  }

  let text = "Swap"
  if (isDemo) text = "Connect wallet to swap"
  else if (!canSign) text = "Switch network"
  else if (amount == null || amount === 0n) text = "Enter an amount"
  else if (isQuoteLoading) text = "Finding route"
  else if (!quote) text = "No route"
  else if (needsApproval) text = "Approve"
  else text = "Swap"

  const blocked =
    !canSign ||
    isQuoteLoading ||
    !quote ||
    allowance.isPending ||
    amount == null ||
    amount === 0n

  return (
    <Button
      type="button"
      size="lg"
      loading={pending}
      disabled={blocked}
      className="h-16 w-full text-base font-semibold tracking-wider uppercase"
      onClick={onClick}
    >
      {text}
    </Button>
  )
}

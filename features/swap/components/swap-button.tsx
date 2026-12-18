"use client"

import { useSendTransaction, useWriteContract } from "wagmi"

import { Button } from "@/components/ui/button"
import { erc20Abi } from "@/contracts/abi/erc20"
import { AppToken } from "@/contracts/tokens"
import { SwapQuote } from "@/features/swap/services/lifi"
import { useTokenAllowance } from "@/features/swap/hooks/use-token-allowance"
import { useOpenWallet } from "@/features/wallet/hooks/use-open-wallet"
import { useTrackedTx } from "@/features/wallet/hooks/use-tracked-tx"

type SwapButtonProps = {
  owner?: `0x${string}`
  from?: AppToken
  amount: bigint | null
  balance: bigint
  quote?: SwapQuote
  isQuoteLoading: boolean
  sameToken: boolean
  canSign: boolean
  isDemo: boolean
  chainId?: number
  isTestnet: boolean
}

export function SwapButton({
  owner,
  from,
  amount,
  balance,
  quote,
  isQuoteLoading,
  sameToken,
  canSign,
  isDemo,
  chainId,
  isTestnet,
}: SwapButtonProps) {
  const { send, pending } = useTrackedTx()
  const openWallet = useOpenWallet()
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
  const insufficient = amount != null && amount > balance
  const ready =
    !sameToken &&
    !isQuoteLoading &&
    Boolean(quote) &&
    !allowance.isPending &&
    amount != null &&
    amount > 0n &&
    !insufficient

  const onClick = () => {
    if (isDemo) {
      openWallet()
      return
    }

    if (!canSign || !from || !quote || !chainId || amount == null) return

    if (needsApproval && from.address && quote.approvalAddress) {
      return send(
        "Approve the router to spend this token. You will sign the swap next.",
        () =>
          writeContract({
            address: from.address!,
            abi: erc20Abi,
            functionName: "approve",
            args: [quote.approvalAddress!, amount],
            chainId,
          }),
        { success: "Approved. Press Swap to finish." }
      )
    }

    return send(
      isTestnet
        ? "Confirm the testnet swap in your wallet."
        : "Confirm the swap in your wallet. This spends real funds.",
      () =>
        sendTransaction({
          to: quote.transactionRequest.to,
          data: quote.transactionRequest.data,
          value: quote.transactionRequest.value,
          chainId,
        }),
      { success: "Swap confirmed." }
    )
  }

  let text = "Swap"
  if (sameToken) text = "Choose two tokens"
  else if (amount == null || amount === 0n) text = "Enter an amount"
  else if (insufficient) text = "Not enough balance"
  else if (isQuoteLoading) text = "Finding route"
  else if (!quote) text = "No route"
  else if (isDemo) text = "Connect wallet to swap"
  else if (!canSign) text = "Switch network"
  else if (needsApproval) text = "Approve"
  else text = "Swap"

  const blocked = isDemo ? !ready : !canSign || !ready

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

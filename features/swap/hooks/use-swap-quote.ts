"use client"

import { useEffect, useState } from "react"
import { useQuery } from "@tanstack/react-query"

import { AppToken } from "@/contracts/tokens"
import { fetchSwapQuote } from "@/features/swap/services/lifi"
import { parseTokenAmount } from "@/lib/math"

type UseSwapQuoteInput = {
  chainId?: number
  from?: AppToken
  to?: AppToken
  amount: string
  address?: `0x${string}`
  slippagePercent: string
}

export function useSwapQuote({
  chainId,
  from,
  to,
  amount,
  address,
  slippagePercent,
}: UseSwapQuoteInput) {
  const debouncedAmount = useDebounced(amount, 500)
  const parsed = from ? parseTokenAmount(debouncedAmount, from.decimals) : null
  const liveParsed = from ? parseTokenAmount(amount, from.decimals) : null
  const slippage = Number(slippagePercent) / 100
  const sameToken = from?.symbol === to?.symbol
  const ready =
    chainId !== undefined &&
    from !== undefined &&
    to !== undefined &&
    address !== undefined &&
    parsed !== null &&
    parsed > 0n &&
    !sameToken &&
    Number.isFinite(slippage) &&
    slippage > 0 &&
    slippage <= 0.5

  const query = useQuery({
    queryKey: [
      "swap-quote",
      chainId,
      from?.symbol,
      to?.symbol,
      parsed?.toString(),
      address,
      slippage,
    ],
    queryFn: () =>
      fetchSwapQuote({
        chainId: chainId as number,
        fromToken: from?.address ?? null,
        toToken: to?.address ?? null,
        fromAmount: parsed as bigint,
        fromAddress: address as `0x${string}`,
        slippage,
      }),
    enabled: ready,
    retry: false,
    staleTime: 15_000,
  })

  return {
    ...query,
    isDebouncing:
      amount !== debouncedAmount && liveParsed != null && liveParsed > 0n,
  }
}

function useDebounced(value: string, delay: number) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delay)
    return () => window.clearTimeout(timer)
  }, [value, delay])

  return debounced
}

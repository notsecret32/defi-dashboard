"use client"

import { useQuery } from "@tanstack/react-query"
import { formatUnits } from "viem"

import { AppToken } from "@/contracts/tokens"
import { TokenBalance } from "@/features/portfolio/hooks/use-portfolio-balances"
import {
  fetchPriceHistory,
  llamaCoinId,
} from "@/features/portfolio/services/defillama"
import { SupportedChainId } from "@/types/web3"

export type HistoryPoint = {
  date: string
  value: number
}

/**
 * Reconstructs portfolio value from *current* balances × historical prices.
 * A wallet-only app cannot see past balances without an indexer.
 */
export function usePortfolioHistory(
  chainId: SupportedChainId | undefined,
  balances: TokenBalance[],
  span: 7 | 30
) {
  const held = balances.filter((row) => row.balance > 0n)
  const coinIds = chainId
    ? held.map((row) => llamaCoinId(chainId, row.token))
    : []

  return useQuery({
    queryKey: [
      "portfolio-history",
      chainId,
      span,
      coinIds,
      held.map(amountKey),
    ],
    queryFn: async (): Promise<HistoryPoint[]> => {
      if (!chainId) return []
      const history = await fetchPriceHistory(coinIds, span)
      return buildSeries(chainId, held, history)
    },
    enabled: chainId !== undefined && held.length > 0,
    staleTime: 5 * 60_000,
  })
}

function amountKey(row: TokenBalance) {
  return `${row.token.symbol}:${row.balance.toString()}`
}

function buildSeries(
  chainId: SupportedChainId,
  held: TokenBalance[],
  history: Record<string, { timestamp: number; price: number }[]>
): HistoryPoint[] {
  const axis = held
    .map((row) => history[llamaCoinId(chainId, row.token).toLowerCase()] ?? [])
    .find((points) => points.length > 0)

  if (!axis) return []

  return axis.map((point) => {
    const day = new Date(point.timestamp * 1000).toISOString().slice(0, 10)
    const value = held.reduce((sum, row) => {
      const price = priceOnDay(history, chainId, row.token, day)
      if (price == null) return sum
      return sum + Number(formatUnits(row.balance, row.token.decimals)) * price
    }, 0)

    return {
      date: new Date(point.timestamp * 1000).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      value,
    }
  })
}

function priceOnDay(
  history: Record<string, { timestamp: number; price: number }[]>,
  chainId: SupportedChainId,
  token: AppToken,
  day: string
): number | null {
  const points = history[llamaCoinId(chainId, token).toLowerCase()] ?? []
  const match = points.find(
    (point) =>
      new Date(point.timestamp * 1000).toISOString().slice(0, 10) === day
  )
  return match?.price ?? null
}

"use client"

import { useQuery } from "@tanstack/react-query"
import { formatUnits } from "viem"

import { TokenBalance } from "@/features/portfolio/hooks/use-portfolio-balances"
import {
  fetchPriceHistory,
  llamaCoinId,
  PricePoint,
} from "@/features/portfolio/services/defillama"
import { SupportedChainId } from "@/types/web3"

export type HistoryPoint = {
  date: string
  value: number
}

export function usePortfolioHistory(
  chainId: SupportedChainId | undefined,
  balances: TokenBalance[],
  span: 7 | 30
) {
  const held = balances.filter((row) => row.balance > 0n)
  const heldKey = held
    .map((row) => `${row.token.symbol}:${row.balance}`)
    .join(",")

  return useQuery({
    queryKey: ["portfolio-history", chainId, span, heldKey],
    enabled: chainId !== undefined && held.length > 0,
    staleTime: 5 * 60_000,
    queryFn: async () => {
      if (!chainId) return []
      const history = await fetchPriceHistory(
        held.map((row) => llamaCoinId(chainId, row.token)),
        span
      )
      return chartPoints(chainId, held, history)
    },
  })
}

function chartPoints(
  chainId: SupportedChainId,
  held: TokenBalance[],
  history: Record<string, PricePoint[]>
): HistoryPoint[] {
  const axisId = llamaCoinId(chainId, held[0].token).toLowerCase()
  const axis = history[axisId] ?? []
  const points: HistoryPoint[] = []

  for (const tick of axis) {
    const day = new Date(tick.timestamp * 1000).toISOString().slice(0, 10)
    let value = 0

    for (const row of held) {
      const id = llamaCoinId(chainId, row.token).toLowerCase()
      const price = priceOnDay(history[id] ?? [], day)
      if (price == null) continue
      value += Number(formatUnits(row.balance, row.token.decimals)) * price
    }

    points.push({
      date: new Date(tick.timestamp * 1000).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      value,
    })
  }

  return points
}

function priceOnDay(points: PricePoint[], day: string) {
  for (const point of points) {
    const pointDay = new Date(point.timestamp * 1000).toISOString().slice(0, 10)
    if (pointDay === day) return point.price
  }
  return null
}

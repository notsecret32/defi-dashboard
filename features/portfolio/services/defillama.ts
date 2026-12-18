import { arbitrum, base, sepolia } from "viem/chains"

import { AppToken } from "@/contracts/tokens"
import { SupportedChainId } from "@/types/web3"

const CHAIN_SLUG: Record<SupportedChainId, string> = {
  [arbitrum.id]: "arbitrum",
  [base.id]: "base",
  [sepolia.id]: "sepolia",
}

export function llamaCoinId(chainId: SupportedChainId, token: AppToken) {
  if (!token.address) return "coingecko:ethereum"
  return `${CHAIN_SLUG[chainId]}:${token.address}`
}

type CoinPrice = { price?: number }
type PricePoint = { timestamp: number; price: number }

export type { PricePoint }

export async function fetchTokenPrices(coinIds: string[]) {
  if (coinIds.length === 0) return {}

  const response = await fetch(
    `https://coins.llama.fi/prices/current/${coinIds.join(",")}`
  )
  if (!response.ok) throw new Error("Could not load token prices")

  const body = (await response.json()) as {
    coins?: Record<string, CoinPrice>
  }
  const prices: Record<string, number> = {}

  for (const [id, coin] of Object.entries(body.coins ?? {})) {
    if (typeof coin.price === "number") prices[id.toLowerCase()] = coin.price
  }

  return prices
}

export async function fetchPriceHistory(coinIds: string[], spanDays: 7 | 30) {
  if (coinIds.length === 0) return {}

  const response = await fetch(
    `https://coins.llama.fi/chart/${coinIds.join(",")}?period=1d&span=${spanDays}`
  )
  if (!response.ok) throw new Error("Could not load price history")

  const body = (await response.json()) as {
    coins?: Record<string, { prices?: PricePoint[] }>
  }
  const history: Record<string, PricePoint[]> = {}

  for (const [id, coin] of Object.entries(body.coins ?? {})) {
    history[id.toLowerCase()] = coin.prices ?? []
  }

  return history
}

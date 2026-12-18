import { arbitrum, base, sepolia } from "viem/chains"

import { AppToken } from "@/contracts/tokens"
import { SupportedChainId } from "@/types/web3"

const LLAMA_CHAIN: Record<SupportedChainId, string> = {
  [arbitrum.id]: "arbitrum",
  [base.id]: "base",
  [sepolia.id]: "sepolia",
}

const NATIVE_PRICE_ID = "coingecko:ethereum"

export function llamaCoinId(
  chainId: SupportedChainId,
  token: AppToken
): string {
  if (token.address === null) return NATIVE_PRICE_ID
  return `${LLAMA_CHAIN[chainId]}:${token.address}`
}

type PriceResponse = {
  coins?: Record<string, { price?: number }>
}

type ChartResponse = {
  coins?: Record<string, { prices?: { timestamp: number; price: number }[] }>
}

async function readJson<T>(url: string): Promise<T> {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`DefiLlama request failed (${response.status})`)
  }
  return (await response.json()) as T
}

function indexPrices(coins: PriceResponse["coins"]): Record<string, number> {
  const prices: Record<string, number> = {}
  for (const [id, coin] of Object.entries(coins ?? {})) {
    if (typeof coin.price === "number") prices[id.toLowerCase()] = coin.price
  }
  return prices
}

export async function fetchTokenPrices(
  coinIds: string[]
): Promise<Record<string, number>> {
  if (coinIds.length === 0) return {}
  const unique = [...new Set(coinIds)]
  const body = await readJson<PriceResponse>(
    `https://coins.llama.fi/prices/current/${unique.join(",")}`
  )
  return indexPrices(body.coins)
}

export type PricePoint = { timestamp: number; price: number }

export async function fetchPriceHistory(
  coinIds: string[],
  spanDays: 7 | 30
): Promise<Record<string, PricePoint[]>> {
  if (coinIds.length === 0) return {}
  const unique = [...new Set(coinIds)]
  const body = await readJson<ChartResponse>(
    `https://coins.llama.fi/chart/${unique.join(",")}?period=1d&span=${spanDays}`
  )

  const history: Record<string, PricePoint[]> = {}
  for (const [id, coin] of Object.entries(body.coins ?? {})) {
    history[id.toLowerCase()] = coin.prices ?? []
  }
  return history
}

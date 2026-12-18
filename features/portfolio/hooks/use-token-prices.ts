"use client"

import { useQuery } from "@tanstack/react-query"

import { AppToken } from "@/contracts/tokens"
import {
  fetchTokenPrices,
  llamaCoinId,
} from "@/features/portfolio/services/defillama"
import { SupportedChainId } from "@/types/web3"

export function useTokenPrices(
  chainId: SupportedChainId | undefined,
  tokens: AppToken[]
) {
  const coinIds = chainId
    ? tokens.map((token) => llamaCoinId(chainId, token))
    : []

  const query = useQuery({
    queryKey: ["token-prices", chainId, coinIds],
    queryFn: () => fetchTokenPrices(coinIds),
    enabled: coinIds.length > 0,
    staleTime: 60_000,
  })

  const priceOf = (token: AppToken): number | null => {
    if (!chainId) return null
    const price = query.data?.[llamaCoinId(chainId, token).toLowerCase()]
    return price ?? null
  }

  return { priceOf, isPending: query.isPending, isError: query.isError }
}

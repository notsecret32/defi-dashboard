import { arbitrum, base, sepolia } from "viem/chains"

import { SupportedChainId } from "@/types/web3"

export type TokenSymbol = "ETH" | "USDC" | "USDT" | "ARB" | "WBTC" | "DTT"

export type AppToken = {
  symbol: TokenSymbol
  name: string
  decimals: number
  /** `null` means the chain's native gas token. */
  address: `0x${string}` | null
  color: string
}

const ETH: AppToken = {
  symbol: "ETH",
  name: "Ether",
  decimals: 18,
  address: null,
  color: "#627eea",
}

/** Tokens that exist on each supported chain. Missing markets are omitted, not faked. */
export const TOKENS_BY_CHAIN: Record<SupportedChainId, readonly AppToken[]> = {
  [arbitrum.id]: [
    ETH,
    {
      symbol: "USDC",
      name: "USD Coin",
      decimals: 6,
      address: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
      color: "#2775ca",
    },
    {
      symbol: "USDT",
      name: "Tether",
      decimals: 6,
      address: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",
      color: "#26a17b",
    },
    {
      symbol: "ARB",
      name: "Arbitrum",
      decimals: 18,
      address: "0x912CE59144191C1204E64559FE8253a0e49E6548",
      color: "#12aaff",
    },
    {
      symbol: "WBTC",
      name: "Wrapped Bitcoin",
      decimals: 8,
      address: "0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f",
      color: "#f09242",
    },
  ],
  [base.id]: [
    ETH,
    {
      symbol: "USDC",
      name: "USD Coin",
      decimals: 6,
      address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
      color: "#2775ca",
    },
    {
      symbol: "USDT",
      name: "Tether",
      decimals: 6,
      address: "0xfde4C96c8593536E31F229EA8f37b2ADa2699bb2",
      color: "#26a17b",
    },
    {
      symbol: "WBTC",
      name: "Wrapped Bitcoin",
      decimals: 8,
      address: "0x0555E30da8f98308EdB960aa94C0Db47230d2B9c",
      color: "#f09242",
    },
  ],
  [sepolia.id]: [
    ETH,
    {
      symbol: "USDC",
      name: "USD Coin",
      decimals: 6,
      address: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238",
      color: "#2775ca",
    },
  ],
}

export function getTokens(chainId?: number): readonly AppToken[] {
  if (chainId === undefined) return []
  return TOKENS_BY_CHAIN[chainId as SupportedChainId] ?? []
}

export function findToken(
  chainId: number | undefined,
  symbol: string
): AppToken | null {
  return getTokens(chainId).find((token) => token.symbol === symbol) ?? null
}

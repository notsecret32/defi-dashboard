import { arbitrum, base, sepolia } from "viem/chains"

export const SUPPORTED_TOKENS = ["ETH", "USDC"] as const
export const SUPPORTED_CHAINS = [arbitrum, base, sepolia] as const

export type SupportedToken = (typeof SUPPORTED_TOKENS)[number]
export type SupportedChainId = (typeof SUPPORTED_CHAINS)[number]["id"]

export type TokenBalances = {
  [token in SupportedToken]: number
}

export type TokenConfig = {
  symbol: SupportedToken
  decimals: number
  address: `0x${string}` | null
}

export type ChainConfig = {
  id: SupportedChainId
  name: string
  tier: "mainnet" | "testnet"
  explorerBaseUrl: string
  faucetUrl: string | null
  swapRouter: `0x${string}` | null
  tokens: readonly TokenConfig[]
}

export const CHAIN_CONFIG: Record<SupportedChainId, ChainConfig> = {
  [arbitrum.id]: {
    id: arbitrum.id,
    name: "Arbitrum",
    tier: "mainnet",
    explorerBaseUrl: "https://arbiscan.io",
    faucetUrl: null,
    swapRouter: "0x1111111111111111111111111111111111111111",
    tokens: [
      { symbol: "ETH", decimals: 18, address: null },
      {
        symbol: "USDC",
        decimals: 6,
        address: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
      },
    ],
  },
  [base.id]: {
    id: base.id,
    name: "Base",
    tier: "mainnet",
    explorerBaseUrl: "https://basescan.org",
    faucetUrl: null,
    swapRouter: "0x2222222222222222222222222222222222222222",
    tokens: [
      { symbol: "ETH", decimals: 18, address: null },
      {
        symbol: "USDC",
        decimals: 6,
        address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
      },
    ],
  },
  [sepolia.id]: {
    id: sepolia.id,
    name: "Sepolia",
    tier: "testnet",
    explorerBaseUrl: "https://etherscan.io",
    faucetUrl: "https://google.com",
    swapRouter: "0x3333333333333333333333333333333333333333",
    tokens: [
      { symbol: "ETH", decimals: 18, address: null },
      {
        symbol: "USDC",
        decimals: 6,
        address: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238",
      },
    ],
  },
}

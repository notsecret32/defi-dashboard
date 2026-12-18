import { vi } from "vitest"
import { base } from "viem/chains"

import type { AppToken } from "@/contracts/tokens"
import type { AppSession, SessionCapabilities } from "@/types/session"
import { CHAIN_CONFIG, type ChainConfig, type SupportedChainId } from "@/types/web3"

export const routerMock = {
  push: vi.fn(),
  replace: vi.fn(),
  prefetch: vi.fn(),
  back: vi.fn(),
}

export const navigationState = {
  pathname: "/",
}

export const appkitMock = {
  open: vi.fn(),
  disconnect: vi.fn(),
}

const emptyCapabilities = (): SessionCapabilities => ({
  canRead: false,
  canSwap: false,
  isDemo: false,
  usesRealFunds: false,
  needsNetworkSwitch: false,
})

export const sessionHarness = {
  session: { kind: "disconnected" } as AppSession,
  chain: null as ChainConfig | null,
  capabilities: emptyCapabilities(),
  cacheScope: "disconnected",
  enterDemo: vi.fn(),
  setDemoChain: vi.fn(),
  exitDemo: vi.fn(),
}

export function resetSessionHarness() {
  sessionHarness.session = { kind: "disconnected" }
  sessionHarness.chain = null
  sessionHarness.capabilities = emptyCapabilities()
  sessionHarness.cacheScope = "disconnected"
  sessionHarness.enterDemo.mockReset()
  sessionHarness.setDemoChain.mockReset()
  sessionHarness.exitDemo.mockReset()
}

export function useDemoSession(chainId: SupportedChainId = base.id) {
  sessionHarness.session = {
    kind: "demo",
    address: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045",
    chainId,
  }
  sessionHarness.chain = CHAIN_CONFIG[chainId]
  sessionHarness.capabilities = {
    canRead: true,
    canSwap: false,
    isDemo: true,
    usesRealFunds: false,
    needsNetworkSwitch: false,
  }
  sessionHarness.cacheScope = `demo:${chainId}:0xd8da6bf26964af9d7eed9e03e53415d37aa96045`
}

export function useWalletSession(
  chainId: SupportedChainId,
  tier: "mainnet" | "testnet" = CHAIN_CONFIG[chainId].tier
) {
  sessionHarness.session = {
    kind: "wallet",
    tier,
    address: "0x1111111111111111111111111111111111111111",
    chainId,
  }
  sessionHarness.chain = CHAIN_CONFIG[chainId]
  sessionHarness.capabilities = {
    canRead: true,
    canSwap: true,
    isDemo: false,
    usesRealFunds: tier === "mainnet",
    needsNetworkSwitch: false,
  }
  sessionHarness.cacheScope = `wallet:${chainId}:0x1111111111111111111111111111111111111111`
}

export function useUnsupportedWallet() {
  sessionHarness.session = {
    kind: "wallet",
    tier: "unsupported",
    address: "0x1111111111111111111111111111111111111111",
    chainId: 1,
  }
  sessionHarness.chain = null
  sessionHarness.capabilities = {
    canRead: false,
    canSwap: false,
    isDemo: false,
    usesRealFunds: false,
    needsNetworkSwitch: true,
  }
  sessionHarness.cacheScope = "wallet:1:0x1111111111111111111111111111111111111111"
}

export const activeAddressState: {
  current: {
    address: `0x${string}`
    chainId: SupportedChainId
    isDemo: boolean
  } | null
} = { current: null }

export const portfolioBalancesState = {
  account: null as typeof activeAddressState.current,
  balances: [] as {
    token: AppToken
    balance: bigint
  }[],
  isPending: false,
  isError: false,
}

export const tokenPricesState = {
  priceOf: (token: { symbol: string }): number | null => {
    void token
    return null
  },
  isPending: false,
  isError: false,
}

export const swapQuoteState = {
  data: undefined as
    | {
        toAmount: bigint
        toAmountMin: bigint
        approvalAddress: `0x${string}` | null
        fromAmountUsd: number
        toAmountUsd: number
        transactionRequest: {
          to: `0x${string}`
          data: `0x${string}`
          value: bigint
        }
      }
    | undefined,
  error: null as Error | null,
  isFetching: false,
  isError: false,
  isPending: false,
  isDebouncing: false,
}

export const stakingInfoState = {
  account: null as typeof activeAddressState.current,
  deployment: null as { token: `0x${string}`; pool: `0x${string}` } | null,
  apyBps: 0n,
  staked: 0n,
  reward: 0n,
  walletBalance: 0n,
  allowance: 0n,
  isPending: false,
}

export const stakeActionsState = {
  pending: false,
  deployment: null as { token: `0x${string}`; pool: `0x${string}` } | null,
  approve: vi.fn(),
  stake: vi.fn(),
  unstake: vi.fn(),
  claim: vi.fn(),
  mint: vi.fn(),
}

export const switchChainMock = vi.fn()
export const publicClientMock = {
  waitForTransactionReceipt: vi.fn(async () => ({ status: "success" })),
}
export const walletConnections: {
  connector: {
    getProvider: () => Promise<{
      request: (args: unknown) => Promise<unknown>
    }>
  }
}[] = []

export const openWallet = vi.fn()

export const trackedTxState = {
  send: vi.fn(),
  pending: false,
}

export const allowanceState = {
  allowance: 0n,
  isPending: false,
  isNative: false,
}

export const historyState = {
  data: [] as { date: string; value: number }[],
  isPending: false,
  isError: false,
  isFetching: false,
}

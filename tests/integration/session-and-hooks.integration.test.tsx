import { beforeEach, describe, expect, it, vi } from "vitest"
import { cleanup, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { arbitrum, base, sepolia } from "viem/chains"
import type { ReactNode } from "react"

import { findToken } from "@/contracts/tokens"
import { usePortfolioBalances } from "@/features/portfolio/hooks/use-portfolio-balances"
import { useStakeActions } from "@/features/staking/hooks/use-stake-actions"
import { useStakingInfo } from "@/features/staking/hooks/use-staking-info"
import { useSwapQuote } from "@/features/swap/hooks/use-swap-quote"
import { useTokenAllowance } from "@/features/swap/hooks/use-token-allowance"
import { useActiveAddress } from "@/features/wallet/hooks/use-active-address"
import { useOpenWallet } from "@/features/wallet/hooks/use-open-wallet"
import { useSelectChain } from "@/features/wallet/hooks/use-select-chain"
import { useTrackedTx } from "@/features/wallet/hooks/use-tracked-tx"
import { SessionProvider, useSession } from "@/providers/session-provider"
import { Providers } from "@/app/providers"
import { resetWagmiState, wagmiState } from "../helpers/wagmi-state"
import { renderWithProviders } from "../helpers/render"

function SessionProbe() {
  const { session, capabilities, cacheScope, enterDemo, exitDemo } = useSession()
  const account = useActiveAddress()
  return (
    <div>
      <p data-testid="kind">{session.kind}</p>
      <p data-testid="scope">{cacheScope}</p>
      <p data-testid="read">{String(capabilities.canRead)}</p>
      <p data-testid="account">{account?.address ?? "none"}</p>
      <button type="button" onClick={() => enterDemo(base.id)}>
        Enter demo
      </button>
      <button type="button" onClick={exitDemo}>
        Exit
      </button>
    </div>
  )
}

function QuoteProbe() {
  const quote = useSwapQuote({
    chainId: base.id,
    from: findToken(base.id, "ETH") ?? undefined,
    to: findToken(base.id, "USDC") ?? undefined,
    amount: "1",
    address: "0x1111111111111111111111111111111111111111",
    slippagePercent: "0.5",
  })
  return <p data-testid="quote">{quote.data ? quote.data.toAmount.toString() : "empty"}</p>
}

function BalancesProbe() {
  const { balances, isPending } = usePortfolioBalances()
  return (
    <p data-testid="balances">
      {isPending ? "pending" : balances.map((row) => row.balance.toString()).join(",")}
    </p>
  )
}

function AllowanceProbe() {
  const allowance = useTokenAllowance({
    token: "0x2222222222222222222222222222222222222222",
    owner: "0x1111111111111111111111111111111111111111",
    spender: "0x3333333333333333333333333333333333333333",
    chainId: base.id,
  })
  return <p data-testid="allowance">{allowance.allowance.toString()}</p>
}

function StakingProbe() {
  const info = useStakingInfo()
  const actions = useStakeActions()
  return (
    <div>
      <p data-testid="staked">{info.staked.toString()}</p>
      <button type="button" onClick={() => actions.mint()}>
        Mint
      </button>
      <button type="button" onClick={() => actions.stake(1n)}>
        Stake
      </button>
      <button type="button" onClick={() => actions.claim()}>
        Claim
      </button>
    </div>
  )
}

function ChainProbe() {
  const { selectChain } = useSelectChain()
  return (
    <button type="button" onClick={() => selectChain(sepolia.id)}>
      Select Sepolia
    </button>
  )
}

function TrackedProbe() {
  const { send } = useTrackedTx()
  return (
    <button
      type="button"
      onClick={() => send("Sign stake", async () => "0xhash")}
    >
      Send
    </button>
  )
}

function WalletProbe() {
  const open = useOpenWallet()
  return (
    <button type="button" onClick={open}>
      Open wallet
    </button>
  )
}

function wrap(node: ReactNode) {
  return <SessionProvider>{node}</SessionProvider>
}

describe("session provider and on-chain hooks", () => {
  beforeEach(() => {
    resetWagmiState()
    document.cookie = "demo=; path=/; max-age=0"
    vi.unstubAllGlobals()
  })

  it("enters demo, yields to a wallet, and restores from the cookie", async () => {
    const user = userEvent.setup()
    const view = renderWithProviders(wrap(<SessionProbe />))
    expect(screen.getByTestId("kind")).toHaveTextContent("disconnected")
    await user.click(screen.getByRole("button", { name: "Enter demo" }))
    expect(screen.getByTestId("kind")).toHaveTextContent("demo")
    expect(screen.getByTestId("read")).toHaveTextContent("true")
    expect(document.cookie).toContain(`demo=${base.id}`)
    expect(screen.getByTestId("account").textContent).toMatch(/^0x/)

    wagmiState.connection = {
      address: "0x1111111111111111111111111111111111111111",
      chainId: arbitrum.id,
      isConnected: true,
      status: "connected",
    }
    view.rerender(wrap(<SessionProbe />))
    expect(screen.getByTestId("kind")).toHaveTextContent("wallet")
    expect(screen.getByTestId("scope").textContent).toContain("wallet:")

    await user.click(screen.getByRole("button", { name: "Exit" }))
    expect(screen.getByTestId("kind")).toHaveTextContent("wallet")

    cleanup()
    wagmiState.connection = {
      address: undefined,
      chainId: undefined,
      isConnected: false,
      status: "connecting",
    }
    renderWithProviders(
      <SessionProvider
        initialDemo={{ isDemoMode: true, demoChainId: sepolia.id }}
      >
        <SessionProbe />
      </SessionProvider>
    )
    expect(screen.getByTestId("kind")).toHaveTextContent("demo")
  })

  it("loads prices, history, balances, allowance, and a debounced quote", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        return {
          ok: true,
          json: async () => ({
            estimate: {
              toAmount: "5",
              toAmountMin: "4",
              fromAmountUSD: "1",
              toAmountUSD: "1",
            },
            transactionRequest: {
              to: "0x3333333333333333333333333333333333333333",
              data: "0xab",
            },
          }),
        }
      })
    )

    wagmiState.connection = {
      address: "0x1111111111111111111111111111111111111111",
      chainId: base.id,
      isConnected: true,
      status: "connected",
    }
    wagmiState.balance = { data: { value: 3n }, isPending: false, isError: false }
    wagmiState.readContracts = {
      data: [{ status: "success", result: 9n }],
      isPending: false,
      isError: false,
    }
    wagmiState.reads.allowance = 42n

    renderWithProviders(
      wrap(
        <>
          <QuoteProbe />
          <BalancesProbe />
          <AllowanceProbe />
        </>
      )
    )

    await waitFor(() => {
      expect(screen.getByTestId("quote")).toHaveTextContent("5")
    })
    expect(screen.getByTestId("balances").textContent).toContain("3")
    expect(screen.getByTestId("allowance")).toHaveTextContent("42")
  })

  it("tracks a transaction, stakes on Sepolia, and switches chains", async () => {
    const user = userEvent.setup()
    wagmiState.connection = {
      address: "0x1111111111111111111111111111111111111111",
      chainId: sepolia.id,
      isConnected: true,
      status: "connected",
    }
    wagmiState.reads = {
      apyBps: 800n,
      staked: 4n,
      pendingReward: 1n,
      balanceOf: 10n,
      allowance: 0n,
    }
    const request = vi.fn(async () => null)
    wagmiState.connections = [{ connector: { getProvider: async () => ({ request }) } }]
    wagmiState.switchChain.mockImplementation((_args, options) => {
      options?.onError?.(new Error("missing chain"))
    })

    renderWithProviders(
      wrap(
        <>
          <StakingProbe />
          <TrackedProbe />
          <ChainProbe />
          <WalletProbe />
        </>
      )
    )

    expect(screen.getByTestId("staked")).toHaveTextContent("4")
    await user.click(screen.getByRole("button", { name: "Send" }))
    await waitFor(() => {
      expect(screen.getByText("Transaction confirmed")).toBeInTheDocument()
    })
    await user.click(screen.getByRole("button", { name: "Mint" }))
    await user.click(screen.getByRole("button", { name: "Stake" }))
    await user.click(screen.getByRole("button", { name: "Claim" }))
    expect(wagmiState.writeContract).toHaveBeenCalled()

    await user.click(screen.getByRole("button", { name: "Open wallet" }))
    expect(wagmiState.open).toHaveBeenCalled()

    wagmiState.connection = {
      address: "0x1111111111111111111111111111111111111111",
      chainId: base.id,
      isConnected: true,
      status: "connected",
    }
    cleanup()
    renderWithProviders(
      wrap(
        <>
          <ChainProbe />
        </>
      )
    )
    await user.click(screen.getByRole("button", { name: "Select Sepolia" }))
    await waitFor(() => {
      expect(request).toHaveBeenCalled()
    })
  })

  it("mounts the app providers around a disconnected session", () => {
    const client = new QueryClient()
    renderWithProviders(
      <Providers cookies={null}>
        <QueryClientProvider client={client}>
          <p>shell</p>
        </QueryClientProvider>
      </Providers>
    )
    expect(screen.getByText("shell")).toBeInTheDocument()
  })

  it("covers a quote that is not ready and a native allowance", () => {
    function Idle() {
      const quote = useSwapQuote({
        chainId: base.id,
        from: findToken(base.id, "ETH") ?? undefined,
        to: findToken(base.id, "ETH") ?? undefined,
        amount: "0",
        address: "0x1111111111111111111111111111111111111111",
        slippagePercent: "0",
      })
      const native = useTokenAllowance({
        token: null,
        owner: "0x1111111111111111111111111111111111111111",
        spender: null,
        chainId: base.id,
      })
      return (
        <p>
          {String(quote.isDebouncing)}:{String(native.isNative)}
        </p>
      )
    }
    renderWithProviders(wrap(<Idle />))
    expect(screen.getByText("false:true")).toBeInTheDocument()
  })
})

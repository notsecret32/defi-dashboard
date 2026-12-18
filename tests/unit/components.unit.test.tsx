import { beforeEach, describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { arbitrum, base, sepolia } from "viem/chains"

import { Activity } from "@/features/account/components/activity"
import { BalanceCard } from "@/features/account/components/balance-card"
import { Profile } from "@/features/account/components/profile"
import { StakeDetails } from "@/features/account/components/stake-details"
import { StakeFaq } from "@/features/account/components/stake-faq"
import { StakeForm } from "@/features/account/components/stake-form"
import { StakingCard } from "@/features/account/components/staking-card"
import { CommunitySection } from "@/features/landing/components/community-section"
import { FeatureCardsSection } from "@/features/landing/components/feature-cards-section"
import { AssetsTable } from "@/features/portfolio/components/assets-table"
import { PortfolioChart } from "@/features/portfolio/components/portfolio-chart"
import { PortfolioSummary } from "@/features/portfolio/components/portfolio-summary"
import { MintPanel } from "@/features/staking/components/mint-panel"
import { Slippage } from "@/features/swap/components/slippage"
import { SwapButton } from "@/features/swap/components/swap-button"
import { SwapDetails } from "@/features/swap/components/swap-details"
import { SwapForm } from "@/features/swap/components/swap-form"
import { TokenInput } from "@/features/swap/components/token-input"
import { ConnectButton } from "@/features/wallet/components/connect-button"
import { LogoutButton } from "@/features/wallet/components/logout-button"
import { ModeGuide } from "@/features/wallet/components/mode-guide"
import { NetworkSwitcher } from "@/features/wallet/components/network-switcher"
import { RequireSession } from "@/features/wallet/components/require-session"
import { SessionBanner } from "@/features/wallet/components/session-banner"
import { UnsupportedNetwork } from "@/features/wallet/components/unsupported-network"
import { DemoButton } from "@/components/demo-button"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { HeaderNavigation } from "@/components/header-navigation"
import { Loading } from "@/components/loading"
import { Centered } from "@/components/shared/centered"
import { Container } from "@/components/shared/container"
import { EmptyState } from "@/components/shared/empty-state"
import { ExplorerLink } from "@/components/shared/explorer-link"
import { PageHeading } from "@/components/shared/page-heading"
import { Panel } from "@/components/shared/panel"
import { Section } from "@/components/shared/section"
import { Skeleton } from "@/components/shared/skeleton"
import { TokenIcon } from "@/components/shared/token-icon"
import { ThemeProvider } from "@/components/theme-provider"
import { useToast } from "@/components/toast-provider"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { findToken } from "@/contracts/tokens"
import {
  activeAddressState,
  allowanceState,
  appkitMock,
  historyState,
  navigationState,
  openWallet,
  portfolioBalancesState,
  resetSessionHarness,
  routerMock,
  sessionHarness,
  switchChainMock,
  stakeActionsState,
  stakingInfoState,
  swapQuoteState,
  tokenPricesState,
  useDemoSession,
  useUnsupportedWallet,
  useWalletSession,
} from "../helpers/harness"
import { renderWithProviders } from "../helpers/render"

const eth = findToken(base.id, "ETH")
const usdc = findToken(base.id, "USDC")

function ProbeToast() {
  const { push } = useToast()
  return (
    <button
      type="button"
      onClick={() =>
        push({
          title: "Saved",
          description: "Copied",
          href: "https://basescan.org/tx/0x1",
          tone: "success",
        })
      }
    >
      Push toast
    </button>
  )
}

describe("shared UI and shell", () => {
  beforeEach(() => {
    resetSessionHarness()
    navigationState.pathname = "/"
    routerMock.push.mockReset()
    routerMock.replace.mockReset()
    appkitMock.open.mockReset()
    appkitMock.disconnect.mockReset()
    openWallet.mockReset()
    switchChainMock.mockReset()
    activeAddressState.current = null
    portfolioBalancesState.balances = []
    portfolioBalancesState.isPending = false
    tokenPricesState.priceOf = () => null
    swapQuoteState.data = undefined
    swapQuoteState.isError = false
    swapQuoteState.isFetching = false
    swapQuoteState.isDebouncing = false
    swapQuoteState.error = null
    stakingInfoState.deployment = null
    stakingInfoState.staked = 0n
    stakingInfoState.reward = 0n
    stakingInfoState.apyBps = 800n
    stakingInfoState.walletBalance = 0n
    stakingInfoState.allowance = 0n
    stakeActionsState.pending = false
    allowanceState.allowance = 0n
    allowanceState.isPending = false
    allowanceState.isNative = false
    historyState.data = []
    historyState.isPending = false
    historyState.isError = false
    vi.stubGlobal("navigator", {
      ...navigator,
      clipboard: { writeText: vi.fn().mockResolvedValue(undefined) },
    })
  })

  it("renders layout primitives, loading, and form controls", async () => {
    const user = userEvent.setup()
    renderWithProviders(
      <ThemeProvider>
        <Container width="narrow" padded={false}>
          <Section space="sm" id="top">
            <Centered>
              <PageHeading title="Title" description="Subtitle" />
            </Centered>
          </Section>
          <Panel>panel</Panel>
          <EmptyState title="Nothing here" description="Try another network" />
          <ExplorerLink href="https://basescan.org">Explorer</ExplorerLink>
          <TokenIcon symbol="USDC" color="#2775ca" />
          <Skeleton className="h-4" />
          <Loading title="Please wait" description="Fetching balances" />
          <Separator />
          <Label htmlFor="amount">Amount</Label>
          <Input id="amount" aria-label="Amount field" defaultValue="1" />
          <Button loading icon={<span>i</span>}>
            Busy
          </Button>
          <Button asChild>
            <a href="/swap">Go swap</a>
          </Button>
          <FieldSet>
            <FieldLegend>Legend</FieldLegend>
            <FieldGroup>
              <Field>
                <FieldLabel>Label</FieldLabel>
                <FieldTitle>Title</FieldTitle>
                <FieldDescription>Help</FieldDescription>
                <FieldError errors={[{ message: "Too small" }, { message: "Required" }]} />
              </Field>
              <FieldSeparator>or</FieldSeparator>
            </FieldGroup>
          </FieldSet>
          <Select defaultValue="eth">
            <SelectTrigger aria-label="Token select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="eth">ETH</SelectItem>
            </SelectContent>
          </Select>
        </Container>
      </ThemeProvider>
    )

    expect(screen.getByRole("heading", { name: "Title" })).toBeInTheDocument()
    expect(screen.getByText("Nothing here")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /Explorer/ })).toHaveAttribute(
      "href",
      "https://basescan.org"
    )
    expect(screen.getByRole("status")).toHaveTextContent("Please wait")
    expect(screen.getByRole("alert")).toHaveTextContent("Too small")
    await user.click(screen.getByRole("button", { name: "Busy" }))
  })

  it("throws when a toast is pushed outside the provider and dismisses inside it", async () => {
    const user = userEvent.setup()
    function Outside() {
      useToast()
      return null
    }
    expect(() => render(<Outside />)).toThrow(/ToastProvider/)
    renderWithProviders(<ProbeToast />)
    await user.click(screen.getByRole("button", { name: "Push toast" }))
    expect(screen.getByText("Saved")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /View on explorer/ })).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Dismiss notification" }))
    expect(screen.queryByText("Saved")).not.toBeInTheDocument()
  })

  it("renders the marketing shell and switches demo intent", async () => {
    const user = userEvent.setup()
    navigationState.pathname = "/swap"
    renderWithProviders(
      <>
        <Header />
        <Footer />
        <HeaderNavigation mobile />
        <FeatureCardsSection />
        <CommunitySection />
        <ModeGuide compact />
      </>
    )

    expect(screen.getByRole("link", { name: "DeFi Dashboard home" })).toHaveAttribute(
      "href",
      "/"
    )
    expect(screen.getAllByRole("link", { name: "Exchange" }).length).toBeGreaterThan(0)
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      expect.stringContaining("github.com")
    )
    expect(screen.getByText("Open Source")).toBeInTheDocument()
    expect(screen.getByText(/With you every/)).toBeInTheDocument()

    await user.click(
      screen.getByRole("button", {
        name: "View a public wallet in read-only demo mode",
      })
    )
    expect(sessionHarness.enterDemo).toHaveBeenCalled()
  })

  it("covers wallet session banners, prompts, and network switching", async () => {
    const user = userEvent.setup()
    const { rerender } = renderWithProviders(
      <>
        <SessionBanner />
        <DemoButton />
        <ConnectButton />
        <RequireSession>
          <p>secret</p>
        </RequireSession>
        <UnsupportedNetwork>
          <p>app</p>
        </UnsupportedNetwork>
      </>
    )

    expect(screen.getByRole("heading", { name: "Choose how to continue" })).toBeInTheDocument()
    expect(screen.queryByText("secret")).not.toBeInTheDocument()
    expect(screen.getByText("app")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "View demo" }))
    expect(sessionHarness.enterDemo).toHaveBeenCalledWith(base.id)
    await user.click(screen.getAllByRole("button", { name: "Connect" })[0])
    expect(openWallet).toHaveBeenCalled()

    useDemoSession(sepolia.id)
    navigationState.pathname = "/account"
    rerender(
      <>
        <SessionBanner />
        <DemoButton />
        <ConnectButton compact variant="outline" />
        <LogoutButton />
        <NetworkSwitcher />
        <RequireSession>
          <UnsupportedNetwork>
            <p>inside</p>
          </UnsupportedNetwork>
        </RequireSession>
      </>
    )
    expect(screen.getByText(/Demo · read-only/)).toBeInTheDocument()
    expect(screen.getByText("inside")).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Exit demo mode" }))
    expect(sessionHarness.exitDemo).toHaveBeenCalled()
    await user.click(screen.getAllByRole("button", { name: "Exit demo" })[1])
    expect(routerMock.replace).toHaveBeenCalledWith("/")

    useWalletSession(arbitrum.id)
    navigationState.pathname = "/staking"
    rerender(
      <>
        <SessionBanner />
        <ConnectButton />
        <LogoutButton />
        <NetworkSwitcher />
        <Profile />
      </>
    )
    expect(screen.getByText(/Mainnet · Arbitrum/)).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Your wallet" })).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Account" }))
    expect(routerMock.push).toHaveBeenCalledWith("/account")
    await user.click(screen.getByRole("button", { name: "Logout" }))
    expect(appkitMock.disconnect).toHaveBeenCalled()

    useWalletSession(sepolia.id, "testnet")
    navigationState.pathname = "/account"
    rerender(<SessionBanner />)
    expect(screen.getByText(/Testnet · Sepolia/)).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Open staking" })).toHaveAttribute(
      "href",
      "/staking"
    )

    sessionHarness.session = { kind: "connecting" }
    rerender(
      <RequireSession>
        <p>hidden</p>
      </RequireSession>
    )
    expect(screen.getByText("Connecting wallet")).toBeInTheDocument()

    useUnsupportedWallet()
    rerender(
      <>
        <SessionBanner />
        <NetworkSwitcher />
        <UnsupportedNetwork>
          <p>blocked</p>
        </UnsupportedNetwork>
      </>
    )
    expect(screen.getByRole("heading", { name: "Unsupported network" })).toBeInTheDocument()
    expect(screen.queryByText("blocked")).not.toBeInTheDocument()
    await user.click(screen.getAllByRole("button", { name: /Switch/ })[0])
    expect(switchChainMock).toHaveBeenCalled()
  })
})

describe("portfolio, swap, and staking views", () => {
  beforeEach(() => {
    resetSessionHarness()
    useWalletSession(base.id)
    activeAddressState.current = {
      address: "0x1111111111111111111111111111111111111111",
      chainId: base.id,
      isDemo: false,
    }
    if (!eth || !usdc) throw new Error("expected base tokens")
    portfolioBalancesState.balances = [
      { token: eth, balance: 2n * 10n ** 18n },
      { token: usdc, balance: 0n },
    ]
    portfolioBalancesState.account = activeAddressState.current
    tokenPricesState.priceOf = (token) => (token.symbol === "ETH" ? 2000 : null)
    historyState.data = [{ date: "Jan 1", value: 10 }]
    historyState.isPending = false
    swapQuoteState.data = undefined
    allowanceState.allowance = 0n
    allowanceState.isPending = false
    openWallet.mockReset()
  })

  it("renders balances, an empty table, and a chart", async () => {
    const user = userEvent.setup()
    const { rerender } = renderWithProviders(
      <>
        <PortfolioSummary
          total={4000}
          address="0x1111111111111111111111111111111111111111"
          chainName="Base"
          isPending={false}
        />
        <BalanceCard
          total={4000}
          address="0x1111111111111111111111111111111111111111"
          isPending={false}
        />
        <AssetsTable
          rows={portfolioBalancesState.balances}
          priceOf={(token) => (token.symbol === "ETH" ? 2000 : null)}
          isPending={false}
        />
        <PortfolioChart
          chainId={base.id}
          balances={portfolioBalancesState.balances}
          isBalancesPending={false}
        />
        <Activity
          items={[
            {
              pair: "ETH → USDC",
              kind: "Swap",
              detail: "1 ETH",
              date: "Jan 1",
              time: "12:00",
            },
          ]}
        />
      </>
    )

    expect(screen.getAllByText("$4,000").length).toBeGreaterThan(0)
    expect(screen.getAllByText("ETH").length).toBeGreaterThan(0)
    expect(screen.getByText("ETH → USDC")).toBeInTheDocument()
    await user.click(screen.getAllByRole("button", { name: "Copy wallet address" })[0])
    await user.click(screen.getByRole("button", { name: "30d" }))

    rerender(
      <>
        <PortfolioSummary total={0} isPending />
        <BalanceCard total={0} isPending />
        <AssetsTable rows={[]} priceOf={() => null} isPending={false} />
        <PortfolioChart chainId={undefined} balances={[]} isBalancesPending />
        <Activity />
      </>
    )
    expect(screen.getByText("No tokens yet")).toBeInTheDocument()
    expect(screen.getByText("No activity in this view")).toBeInTheDocument()
    expect(screen.getByText("No wallet")).toBeInTheDocument()
  })

  it("renders swap controls for demo, testnet, and a signable quote", async () => {
    const user = userEvent.setup()
    useDemoSession(base.id)
    activeAddressState.current = {
      address: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045",
      chainId: base.id,
      isDemo: true,
    }
    const { rerender } = renderWithProviders(
      <>
        <SwapForm />
        <Slippage value="0.5" onChange={vi.fn()} />
        <TokenInput
          label="You receive"
          token={{
            symbol: "ETH",
            name: "Ether",
            iconBg: "#627eea",
            balance: "1",
          }}
          tokens={[
            { symbol: "ETH", name: "Ether", iconBg: "#627eea", balance: "1" },
            {
              symbol: "USDC",
              name: "USD Coin",
              iconBg: "#2775ca",
              iconSrc: "/usdc.svg",
              balance: "2",
            },
          ]}
          amount="1.2a"
          usdValue="$10"
          onAmountChange={vi.fn()}
          onTokenChange={vi.fn()}
          onMax={vi.fn()}
        />
        <SwapDetails rows={[{ label: "Route", value: "LI.FI" }]} />
      </>
    )
    expect(screen.getByText(/Demo can preview a quote/)).toBeInTheDocument()
    await user.click(screen.getAllByRole("button", { name: "0.5%" })[0])
    await user.click(screen.getAllByRole("button", { name: "Max" })[0])

    useWalletSession(sepolia.id, "testnet")
    sessionHarness.capabilities.canSwap = false
    rerender(<SwapForm />)
    expect(screen.getByText(/Sepolia/)).toBeInTheDocument()

    useWalletSession(base.id)
    swapQuoteState.isError = true
    swapQuoteState.error = new Error("No route found")
    rerender(<SwapForm />)
    expect(screen.getByText("No route found")).toBeInTheDocument()

    if (!eth) throw new Error("missing eth")
    swapQuoteState.isError = false
    swapQuoteState.data = {
      toAmount: 1_000_000n,
      toAmountMin: 900_000n,
      approvalAddress: "0x2222222222222222222222222222222222222222",
      fromAmountUsd: 100,
      toAmountUsd: 99,
      transactionRequest: {
        to: "0x3333333333333333333333333333333333333333",
        data: "0x1234",
        value: 0n,
      },
    }
    allowanceState.allowance = 0n
    renderWithProviders(
      <SwapButton
        owner="0x1111111111111111111111111111111111111111"
        from={usdc ?? eth}
        amount={1_000_000n}
        balance={5_000_000n}
        quote={swapQuoteState.data}
        isQuoteLoading={false}
        sameToken={false}
        canSign
        isDemo={false}
        chainId={base.id}
        isTestnet={false}
      />
    )
    await user.click(screen.getByRole("button", { name: "Approve" }))
    expect(await screen.findByText(/Transaction/)).toBeInTheDocument()

    renderWithProviders(
      <SwapButton
        from={eth}
        amount={2n}
        balance={1n}
        isQuoteLoading={false}
        sameToken
        canSign={false}
        isDemo
        isTestnet={false}
      />
    )
    expect(screen.getByRole("button", { name: "Choose two tokens" })).toBeDisabled()
  })

  it("renders staking empty, sepolia, and mint states", async () => {
    const user = userEvent.setup()
    useWalletSession(base.id)
    const { rerender } = renderWithProviders(
      <>
        <StakeForm />
        <StakeFaq />
        <StakeDetails rows={[{ label: "Pool", value: "Sepolia" }]} />
        <StakingCard />
      </>
    )
    expect(screen.getByRole("button", { name: "Switch to Sepolia" })).toBeInTheDocument()
    expect(screen.getByText("What is staking?")).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Switch to Sepolia" }))
    expect(switchChainMock).toHaveBeenCalled()

    useDemoSession(base.id)
    rerender(<StakeForm />)
    expect(screen.getAllByRole("button", { name: "Connect wallet" }).length).toBeGreaterThan(0)

    useWalletSession(sepolia.id, "testnet")
    stakingInfoState.deployment = null
    rerender(<StakeForm />)
    expect(screen.getByText(/not configured/)).toBeInTheDocument()

    stakingInfoState.deployment = {
      token: "0xBa8bdD0C3eFbf7F12777AC240D985203BBa15f6a",
      pool: "0xAAD6fFF6174a6a9bd9E831163b608808f156e7d8",
    }
    stakingInfoState.walletBalance = 1_000n * 10n ** 18n
    stakingInfoState.staked = 10n * 10n ** 18n
    stakingInfoState.reward = 1n * 10n ** 18n
    stakingInfoState.apyBps = 800n
    stakingInfoState.allowance = 0n
    stakeActionsState.deployment = stakingInfoState.deployment
    rerender(
      <>
        <StakeForm />
        <StakingCard />
        <MintPanel pending={false} onMint={stakeActionsState.mint} />
      </>
    )
    expect(screen.getAllByRole("heading", { name: "Get test tokens" }).length).toBeGreaterThan(0)
    expect(screen.getAllByText("Your stake").length).toBeGreaterThan(0)
    await user.click(screen.getAllByRole("button", { name: "Mint 1,000 DTT" })[0])
    expect(stakeActionsState.mint).toHaveBeenCalled()
  })
})

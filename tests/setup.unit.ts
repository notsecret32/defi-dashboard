import { createElement } from "react"
import { vi } from "vitest"

import {
  activeAddressState,
  allowanceState,
  appkitMock,
  historyState,
  navigationState,
  openWallet,
  portfolioBalancesState,
  routerMock,
  publicClientMock,
  sessionHarness,
  switchChainMock,
  walletConnections,
  stakeActionsState,
  stakingInfoState,
  swapQuoteState,
  tokenPricesState,
} from "./helpers/harness"

vi.mock("next/navigation", () => ({
  usePathname: () => navigationState.pathname,
  useRouter: () => routerMock,
}))

vi.mock("@/providers/session-provider", () => ({
  useSession: () => sessionHarness,
  SessionProvider: ({ children }: { children: React.ReactNode }) => children,
}))

vi.mock("@reown/appkit/react", () => ({
  useAppKit: () => ({ open: appkitMock.open }),
  useDisconnect: () => ({ disconnect: appkitMock.disconnect }),
  createAppKit: vi.fn(),
}))

vi.mock("wagmi", () => ({
  useConnection: () => ({
    status: "disconnected",
    isConnected: false,
    address: undefined,
    chainId: undefined,
  }),
  useBalance: () => ({ data: undefined, isPending: false, isError: false }),
  useReadContracts: () => ({ data: undefined, isPending: false, isError: false }),
  useReadContract: () => ({ data: undefined, isPending: false, isError: false }),
  useWriteContract: () => ({ mutateAsync: vi.fn(), isPending: false }),
  useSendTransaction: () => ({ mutateAsync: vi.fn(), isPending: false }),
  useSwitchChain: () => ({ mutate: switchChainMock, isPending: false }),
  usePublicClient: () => publicClientMock,
  useDisconnect: () => ({ disconnect: vi.fn() }),
}))

vi.mock("@/features/wallet/hooks/use-active-address", () => ({
  useActiveAddress: () => activeAddressState.current,
}))

vi.mock("@/features/portfolio/hooks/use-portfolio-balances", () => ({
  usePortfolioBalances: () => portfolioBalancesState,
  TokenBalance: {},
}))

vi.mock("@/features/portfolio/hooks/use-token-prices", () => ({
  useTokenPrices: () => tokenPricesState,
}))

vi.mock("@/features/portfolio/hooks/use-portfolio-history", () => ({
  usePortfolioHistory: () => historyState,
}))

vi.mock("@/features/swap/hooks/use-swap-quote", () => ({
  useSwapQuote: () => swapQuoteState,
}))

vi.mock("@/features/swap/hooks/use-token-allowance", () => ({
  useTokenAllowance: () => allowanceState,
}))

vi.mock("@/features/staking/hooks/use-staking-info", () => ({
  useStakingInfo: () => stakingInfoState,
}))

vi.mock("@/features/staking/hooks/use-stake-actions", () => ({
  useStakeActions: () => stakeActionsState,
}))

vi.mock("@/features/wallet/hooks/use-open-wallet", () => ({
  useOpenWallet: () => openWallet,
}))

vi.mock("wagmi/actions", () => ({
  getConnections: () => walletConnections,
}))

vi.mock("@/config/wagmi", () => ({
  projectId: "test-project-id",
  networks: [],
  customRpcUrls: {},
  wagmiAdapter: { wagmiConfig: {} },
  config: { id: "test" },
}))

vi.mock("recharts", () => ({
  ResponsiveContainer: ({ children }: { children?: React.ReactNode }) =>
    createElement("div", { "data-testid": "chart" }, children),
  LineChart: ({ children }: { children?: React.ReactNode }) =>
    createElement("div", null, children),
  Line: () => null,
  XAxis: () => null,
  YAxis: () => null,
  Tooltip: () => null,
  CartesianGrid: () => null,
}))

import { vi } from "vitest"

import { navigationState, routerMock } from "./helpers/harness"
import { wagmiState } from "./helpers/wagmi-state"

vi.mock("next/navigation", () => ({
  usePathname: () => navigationState.pathname,
  useRouter: () => routerMock,
}))

vi.mock("@reown/appkit/react", () => ({
  useAppKit: () => ({ open: wagmiState.open }),
  useDisconnect: () => ({ disconnect: wagmiState.disconnect }),
  createAppKit: vi.fn(),
}))

vi.mock("wagmi", () => ({
  useConnection: () => wagmiState.connection,
  useBalance: () => wagmiState.balance,
  useReadContracts: () => wagmiState.readContracts,
  useReadContract: (config: { functionName?: string }) => {
    const name = config.functionName ?? ""
    return {
      data: wagmiState.reads[name],
      isPending: wagmiState.readPending,
      isError: false,
    }
  },
  useWriteContract: () => ({
    mutateAsync: wagmiState.writeContract,
    isPending: false,
  }),
  useSendTransaction: () => ({
    mutateAsync: wagmiState.sendTransaction,
    isPending: false,
  }),
  useSwitchChain: () => ({
    mutate: wagmiState.switchChain,
    isPending: wagmiState.switchPending,
  }),
  usePublicClient: () => wagmiState.publicClient,
  useDisconnect: () => ({ disconnect: wagmiState.disconnect }),
  cookieToInitialState: () => undefined,
  WagmiProvider: ({ children }: { children: React.ReactNode }) => children,
}))

vi.mock("wagmi/actions", () => ({
  getConnections: () => wagmiState.connections,
}))

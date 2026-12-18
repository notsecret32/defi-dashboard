import { vi } from "vitest"

export const wagmiState = {
  connection: {
    address: undefined as `0x${string}` | undefined,
    chainId: undefined as number | undefined,
    isConnected: false,
    status: "disconnected" as
      | "connected"
      | "connecting"
      | "reconnecting"
      | "disconnected",
  },
  balance: {
    data: undefined as { value: bigint } | undefined,
    isPending: false,
    isError: false,
  },
  readContracts: {
    data: undefined as { status: string; result?: bigint }[] | undefined,
    isPending: false,
    isError: false,
  },
  reads: {} as Record<string, bigint | undefined>,
  readPending: false,
  writeContract: vi.fn(async () => "0xabc" as `0x${string}`),
  sendTransaction: vi.fn(async () => "0xdef" as `0x${string}`),
  switchChain: vi.fn(),
  switchPending: false,
  publicClient: {
    waitForTransactionReceipt: vi.fn(async () => ({ status: "success" })),
  } as { waitForTransactionReceipt: ReturnType<typeof vi.fn> } | null,
  disconnect: vi.fn(),
  open: vi.fn(),
  connections: [] as {
    connector: {
      getProvider: () => Promise<{ request: (args: unknown) => Promise<unknown> }>
    }
  }[],
}

export function resetWagmiState() {
  wagmiState.connection = {
    address: undefined,
    chainId: undefined,
    isConnected: false,
    status: "disconnected",
  }
  wagmiState.balance = { data: undefined, isPending: false, isError: false }
  wagmiState.readContracts = { data: undefined, isPending: false, isError: false }
  wagmiState.reads = {}
  wagmiState.readPending = false
  wagmiState.switchPending = false
  wagmiState.publicClient = {
    waitForTransactionReceipt: vi.fn(async () => ({ status: "success" })),
  }
  wagmiState.writeContract.mockReset()
  wagmiState.writeContract.mockResolvedValue("0xabc")
  wagmiState.sendTransaction.mockReset()
  wagmiState.sendTransaction.mockResolvedValue("0xdef")
  wagmiState.switchChain.mockReset()
  wagmiState.disconnect.mockReset()
  wagmiState.open.mockReset()
  wagmiState.connections = []
}

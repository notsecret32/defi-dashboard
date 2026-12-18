import { beforeEach, describe, expect, it, vi } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { arbitrum, base, sepolia } from "viem/chains"

import { useSelectChain } from "@/features/wallet/hooks/use-select-chain"
import { useTrackedTx } from "@/features/wallet/hooks/use-tracked-tx"
import {
  publicClientMock,
  resetSessionHarness,
  sessionHarness,
  switchChainMock,
  useDemoSession,
  useWalletSession,
  walletConnections,
} from "../helpers/harness"
import { renderWithProviders } from "../helpers/render"

function ChainProbe() {
  const { selectChain } = useSelectChain()
  return (
    <button type="button" onClick={() => selectChain(sepolia.id)}>
      Select Sepolia
    </button>
  )
}

function TxProbe() {
  const { send } = useTrackedTx()
  return (
    <>
      <button type="button" onClick={() => send("Sign stake", async () => "0xhash")}>
        Send
      </button>
      <button
        type="button"
        onClick={() =>
          send("Sign stake", async () => {
            throw new Error("User rejected the request.")
          })
        }
      >
        Fail
      </button>
    </>
  )
}

describe("wallet actions", () => {
  beforeEach(() => {
    resetSessionHarness()
    switchChainMock.mockReset()
    publicClientMock.waitForTransactionReceipt.mockReset()
    publicClientMock.waitForTransactionReceipt.mockResolvedValue({ status: "success" })
    walletConnections.length = 0
  })

  it("switches a demo preview without a wallet and falls back to add-chain", async () => {
    const user = userEvent.setup()
    useDemoSession(base.id)
    const view = renderWithProviders(<ChainProbe />)
    await user.click(screen.getByRole("button", { name: "Select Sepolia" }))
    expect(sessionHarness.setDemoChain).toHaveBeenCalledWith(sepolia.id)
    expect(switchChainMock).not.toHaveBeenCalled()

    useWalletSession(base.id)
    const request = vi.fn(async () => null)
    walletConnections.push({ connector: { getProvider: async () => ({ request }) } })
    switchChainMock.mockImplementation((_args, options) => {
      options?.onError?.(new Error("missing chain"))
    })
    view.rerender(<ChainProbe />)
    await user.click(screen.getByRole("button", { name: "Select Sepolia" }))
    await waitFor(() => {
      expect(request).toHaveBeenCalled()
    })

    useWalletSession(sepolia.id, "testnet")
    view.rerender(<ChainProbe />)
    await user.click(screen.getByRole("button", { name: "Select Sepolia" }))
    expect(switchChainMock).toHaveBeenCalledTimes(1)
  })

  it("toasts confirmed and rejected transactions", async () => {
    const user = userEvent.setup()
    useWalletSession(arbitrum.id)
    const view = renderWithProviders(<TxProbe />)
    await user.click(screen.getByRole("button", { name: "Send" }))
    await waitFor(() => {
      expect(screen.getByText("Transaction confirmed")).toBeInTheDocument()
    })
    expect(publicClientMock.waitForTransactionReceipt).toHaveBeenCalledTimes(1)

    await user.click(screen.getByRole("button", { name: "Fail" }))
    await waitFor(() => {
      expect(screen.getByText("Transaction failed")).toBeInTheDocument()
    })

    sessionHarness.chain = null
    view.rerender(<TxProbe />)
    await user.click(screen.getByRole("button", { name: "Send" }))
    expect(publicClientMock.waitForTransactionReceipt).toHaveBeenCalledTimes(1)
  })
})

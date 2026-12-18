import { afterEach, describe, expect, it, vi } from "vitest"
import { sepolia } from "viem/chains"

import { findToken } from "@/contracts/tokens"
import { fetchSwapQuote } from "@/features/swap/services/lifi"

const usdc = findToken(sepolia.id, "USDC")

describe("market and quote services", () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("maps a LI.FI quote and rejects incomplete or failed routes", async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal("fetch", fetchMock)
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        estimate: {
          toAmount: "1000000",
          toAmountMin: "990000",
          approvalAddress: "0x2222222222222222222222222222222222222222",
          fromAmountUSD: "10",
          toAmountUSD: "9.9",
        },
        transactionRequest: {
          to: "0x3333333333333333333333333333333333333333",
          data: "0xabcdef",
          value: "0",
        },
      }),
    })

    const quote = await fetchSwapQuote({
      chainId: sepolia.id,
      fromToken: null,
      toToken: usdc?.address ?? null,
      fromAmount: 10n ** 18n,
      fromAddress: "0x1111111111111111111111111111111111111111",
      slippage: 0.005,
    })
    expect(quote.toAmount).toBe(1_000_000n)
    expect(quote.approvalAddress).toMatch(/^0x2222/)
    expect(String(fetchMock.mock.calls[0][0])).toContain("fromToken=ETH")

    fetchMock.mockResolvedValueOnce({
      ok: false,
      status: 404,
      json: async () => ({ message: "No route" }),
    })
    await expect(
      fetchSwapQuote({
        chainId: 1,
        fromToken: "0x4444444444444444444444444444444444444444",
        toToken: "0x5555555555555555555555555555555555555555",
        fromAmount: 1n,
        fromAddress: "0x1111111111111111111111111111111111111111",
        slippage: 0.01,
      })
    ).rejects.toThrow("No route")

    fetchMock.mockResolvedValueOnce({
      ok: false,
      status: 400,
      json: async () => ({}),
    })
    await expect(
      fetchSwapQuote({
        chainId: 1,
        fromToken: null,
        toToken: null,
        fromAmount: 1n,
        fromAddress: "0x1111111111111111111111111111111111111111",
        slippage: 0.01,
      })
    ).rejects.toThrow(/No route found \(400\)/)

    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ estimate: { approvalAddress: "not-an-address" } }),
    })
    await expect(
      fetchSwapQuote({
        chainId: 1,
        fromToken: null,
        toToken: null,
        fromAmount: 1n,
        fromAddress: "0x1111111111111111111111111111111111111111",
        slippage: 0.01,
      })
    ).rejects.toThrow(/incomplete quote/)
  })
})

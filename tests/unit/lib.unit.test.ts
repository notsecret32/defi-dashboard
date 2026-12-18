import { afterEach, describe, expect, it, vi } from "vitest"
import { BaseError } from "viem"
import { arbitrum, base, mainnet, sepolia } from "viem/chains"

import { erc20Abi } from "@/contracts/abi/erc20"
import { stakingAbi } from "@/contracts/abi/staking"
import { getStaking } from "@/contracts/addresses"
import { findToken, getTokens } from "@/contracts/tokens"
import { faqItems, footerLinks, navigation } from "@/config/navigation"
import { DEMO_ADDRESS } from "@/constants/web3"
import {
  clearDemoCookie,
  parseDemoCookie,
  writeDemoCookie,
} from "@/lib/demo-cookie"
import {
  formatAddress,
  formatPercent,
  formatTokenAmount,
  formatUSD,
  parseTokenAmount,
  tokenUsd,
} from "@/lib/format"
import {
  resolveCacheScope,
  resolveCapabilities,
  resolveChain,
  resolveSession,
} from "@/lib/session"
import { getTxErrorMessage } from "@/lib/tx-error"
import { isSupportedChainId } from "@/lib/web3"
import { CHAIN_CONFIG } from "@/types/web3"

describe("format", () => {
  it("shortens addresses and keeps short values", () => {
    expect(formatAddress(DEMO_ADDRESS)).toBe("0xd8dA…6045")
    expect(formatAddress("0xabc", 6, 4)).toBe("0xabc")
    expect(formatAddress(DEMO_ADDRESS, 8, 6)).toBe("0xd8dA6B…A96045")
  })

  it("formats USD, percents, and token amounts", () => {
    expect(formatUSD(null)).toBe("—")
    expect(formatUSD(Number.NaN)).toBe("—")
    expect(formatUSD(12.5)).toBe("$12.50")
    expect(formatUSD(1500)).toBe("$1,500")
    expect(formatPercent(undefined)).toBe("—")
    expect(formatPercent(12.34)).toBe("12.3%")
    expect(formatPercent(1.236)).toBe("1.24%")
    expect(formatTokenAmount(1_500_000_000_000_000_000n, 18)).toBe("1.5")
    expect(formatTokenAmount(1_000_000n, 6, 2)).toBe("1")
    expect(formatTokenAmount(12_345_000_000_000_000_000n, 18)).toBe("12.345")
  })

  it("parses token input and converts balances to USD", () => {
    expect(parseTokenAmount(" 1.5 ", 18)).toBe(1_500_000_000_000_000_000n)
    expect(parseTokenAmount("", 18)).toBeNull()
    expect(parseTokenAmount("1.2.3", 18)).toBeNull()
    expect(parseTokenAmount("abc", 18)).toBeNull()
    expect(parseTokenAmount("1", -1)).toBeNull()
    expect(tokenUsd(2_000_000_000_000_000_000n, 18, 10)).toBe(20)
    expect(tokenUsd(1n, 18, null)).toBeNull()
  })
})

describe("session resolution", () => {
  const address = "0x1111111111111111111111111111111111111111" as const

  it("prefers a connected wallet, including unsupported chains", () => {
    expect(
      resolveSession({
        isConnected: true,
        address,
        chainId: undefined,
        status: "connected",
        isDemoMode: true,
        demoChainId: base.id,
      })
    ).toEqual({ kind: "reconnecting" })

    expect(
      resolveSession({
        isConnected: true,
        address,
        chainId: mainnet.id,
        status: "connected",
        isDemoMode: false,
        demoChainId: base.id,
      })
    ).toEqual({
      kind: "wallet",
      tier: "unsupported",
      address,
      chainId: mainnet.id,
    })

    const wallet = resolveSession({
      isConnected: true,
      address,
      chainId: sepolia.id,
      status: "connected",
      isDemoMode: false,
      demoChainId: base.id,
    })
    expect(wallet).toMatchObject({ kind: "wallet", tier: "testnet" })
    expect(resolveChain(wallet)?.name).toBe("Sepolia")
    expect(resolveCapabilities(wallet, resolveChain(wallet))).toMatchObject({
      canRead: true,
      canSwap: true,
      usesRealFunds: false,
      needsNetworkSwitch: false,
    })
  })

  it("keeps demo ahead of a reconnecting wallet and scopes the cache", () => {
    const demo = resolveSession({
      isConnected: false,
      status: "reconnecting",
      isDemoMode: true,
      demoChainId: arbitrum.id,
    })
    expect(demo.kind).toBe("demo")
    expect(resolveChain(demo)?.tier).toBe("mainnet")
    expect(resolveCapabilities(demo, resolveChain(demo))).toMatchObject({
      canRead: true,
      canSwap: false,
      isDemo: true,
      usesRealFunds: false,
    })
    expect(resolveCacheScope(demo)).toContain("demo:")

    expect(
      resolveSession({
        isConnected: false,
        status: "connecting",
        isDemoMode: false,
        demoChainId: base.id,
      })
    ).toEqual({ kind: "connecting" })

    const disconnected = resolveSession({
      isConnected: false,
      status: "disconnected",
      isDemoMode: false,
      demoChainId: base.id,
    })
    expect(disconnected).toEqual({ kind: "disconnected" })
    expect(resolveChain(disconnected)).toBeNull()
    expect(resolveCapabilities(disconnected, null).canRead).toBe(false)
    expect(resolveCacheScope({ kind: "reconnecting" })).toBe("reconnecting")
  })

  it("marks mainnet wallets as real funds and unsupported wallets as needing a switch", () => {
    const mainnetWallet = resolveSession({
      isConnected: true,
      address,
      chainId: arbitrum.id,
      status: "connected",
      isDemoMode: false,
      demoChainId: base.id,
    })
    expect(resolveCapabilities(mainnetWallet, CHAIN_CONFIG[arbitrum.id])).toMatchObject({
      usesRealFunds: true,
      canSwap: true,
    })

    const unsupported = resolveSession({
      isConnected: true,
      address,
      chainId: 10,
      status: "connected",
      isDemoMode: false,
      demoChainId: base.id,
    })
    expect(resolveChain(unsupported)).toBeNull()
    expect(resolveCapabilities(unsupported, null).needsNetworkSwitch).toBe(true)
    expect(resolveCacheScope(unsupported)).toContain(address.toLowerCase())
  })
})

describe("demo cookie and chain guards", () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    if (typeof document !== "undefined") {
      document.cookie = "demo=; path=/; max-age=0"
    }
  })

  it("parses only supported demo chain ids", () => {
    expect(parseDemoCookie(null).isDemoMode).toBe(false)
    expect(parseDemoCookie("theme=dark").isDemoMode).toBe(false)
    expect(parseDemoCookie(`other=1; demo=${sepolia.id}`)).toEqual({
      isDemoMode: true,
      demoChainId: sepolia.id,
    })
    expect(parseDemoCookie("demo=1").isDemoMode).toBe(false)
    expect(parseDemoCookie("demo=nope").isDemoMode).toBe(false)
  })

  it("writes and clears the demo cookie in the browser", () => {
    writeDemoCookie(base.id)
    expect(document.cookie).toContain(`demo=${base.id}`)
    clearDemoCookie()
    expect(parseDemoCookie(document.cookie).isDemoMode).toBe(false)
  })

  it("no-ops cookie writes outside the browser", () => {
    vi.stubGlobal("document", undefined)
    expect(() => writeDemoCookie(arbitrum.id)).not.toThrow()
    expect(() => clearDemoCookie()).not.toThrow()
  })

  it("recognises configured chains and contract catalogs", () => {
    expect(isSupportedChainId(base.id)).toBe(true)
    expect(isSupportedChainId(1)).toBe(false)
    expect(isSupportedChainId(undefined)).toBe(false)
    expect(getTokens(undefined)).toEqual([])
    expect(getTokens(999)).toEqual([])
    expect(findToken(arbitrum.id, "ARB")?.symbol).toBe("ARB")
    expect(findToken(base.id, "ARB")).toBeNull()
    expect(getStaking(undefined)).toBeNull()
    expect(getStaking(base.id)).toBeNull()
    expect(getStaking(sepolia.id)?.pool).toMatch(/^0x/)
    expect(erc20Abi.length).toBeGreaterThan(0)
    expect(stakingAbi.some((item) => item.type === "function")).toBe(true)
    expect(navigation.map((item) => item.href)).toEqual(["/", "/swap", "/staking"])
    expect(footerLinks.length).toBeGreaterThan(0)
    expect(faqItems.length).toBeGreaterThan(0)
  })
})

describe("transaction errors", () => {
  it("maps wallet rejections and gas errors", () => {
    expect(
      getTxErrorMessage(new BaseError("User rejected the request."))
    ).toBe("You cancelled the request in your wallet.")
    expect(getTxErrorMessage(new BaseError("User denied transaction signature."))).toBe(
      "You cancelled the request in your wallet."
    )
    expect(getTxErrorMessage(new BaseError("insufficient funds for gas"))).toBe(
      "Not enough gas or token balance for this transaction."
    )
    expect(getTxErrorMessage(new BaseError("execution reverted"))).toBe(
      "execution reverted"
    )
  })

  it("hides extension origin crashes and falls back safely", () => {
    expect(getTxErrorMessage(new Error("Origin not allowed"))).toContain("Sepolia")
    expect(getTxErrorMessage(new Error("rpc down"))).toBe("rpc down")
    expect(getTxErrorMessage("nope")).toBe("Something went wrong. Try again.")
    expect(getTxErrorMessage(new Error(""))).toBe("Something went wrong. Try again.")
  })
})

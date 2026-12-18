import { beforeEach, describe, expect, it, vi } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { base, sepolia } from "viem/chains"

import LandingPage from "@/app/(site)/page"
import SiteLayout from "@/app/(site)/layout"
import ProtectedLayout from "@/app/(site)/(protected)/layout"
import AccountPage from "@/app/(site)/(protected)/account/page"
import SwapPage from "@/app/(site)/(protected)/swap/page"
import StakingPage from "@/app/(site)/(protected)/staking/page"
import { findToken } from "@/contracts/tokens"
import {
  fetchPriceHistory,
  fetchTokenPrices,
  llamaCoinId,
} from "@/features/portfolio/services/defillama"
import { usePortfolioHistory } from "@/features/portfolio/hooks/use-portfolio-history"
import { AboutSwapsSection } from "@/features/landing/components/about-swaps-section"
import { FaqSection } from "@/features/landing/components/faq-section"
import { HeroSection } from "@/features/landing/components/hero-section"
import {
  navigationState,
  resetSessionHarness,
  sessionHarness,
  useDemoSession,
} from "../helpers/harness"
import { renderWithProviders } from "../helpers/render"

function HistoryProbe() {
  const eth = findToken(base.id, "ETH")
  const history = usePortfolioHistory(
    base.id,
    eth ? [{ token: eth, balance: 10n ** 18n }] : [],
    7
  )
  return <p data-testid="history">{history.data?.[0]?.value ?? "none"}</p>
}

describe("route-level user journeys", () => {
  beforeEach(() => {
    resetSessionHarness()
    navigationState.pathname = "/"
  })

  it("walks the landing page from hero through FAQ", async () => {
    const user = userEvent.setup()
    renderWithProviders(
      <SiteLayout>
        <LandingPage />
      </SiteLayout>
    )

    expect(
      screen.getByRole("heading", { name: "Swap like a pro" })
    ).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /Get started/ })).toHaveAttribute(
      "href",
      "/swap"
    )
    expect(screen.getByText(/Seamless/)).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Got questions?" })).toBeInTheDocument()

    const question = screen.getByRole("button", {
      name: "Why can't I swap or stake in Demo?",
    })
    await user.click(question)
    expect(
      screen.getByText(/Demo uses someone else's public address/)
    ).toBeInTheDocument()
  })

  it("renders landing sections that a visitor scrolls through", () => {
    renderWithProviders(
      <>
        <HeroSection />
        <AboutSwapsSection />
        <FaqSection />
      </>
    )
    expect(screen.getByText("Anytime. Anywhere")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /Get started/ })).toBeInTheDocument()
  })

  it("gates protected routes until a session exists, then shows each page", () => {
    const view = renderWithProviders(
      <SiteLayout>
        <ProtectedLayout>
          <AccountPage />
        </ProtectedLayout>
      </SiteLayout>
    )
    expect(
      screen.getByRole("heading", { name: "Choose how to continue" })
    ).toBeInTheDocument()

    useDemoSession()
    view.rerender(
      <SiteLayout>
        <ProtectedLayout>
          <AccountPage />
        </ProtectedLayout>
      </SiteLayout>
    )
    expect(screen.getByRole("heading", { name: "Portfolio" })).toBeInTheDocument()
    expect(sessionHarness.capabilities.isDemo).toBe(true)

    navigationState.pathname = "/swap"
    view.rerender(
      <ProtectedLayout>
        <SwapPage />
      </ProtectedLayout>
    )
    expect(screen.getByRole("heading", { name: "DeFi Swap" })).toBeInTheDocument()

    navigationState.pathname = "/staking"
    view.rerender(
      <ProtectedLayout>
        <StakingPage />
      </ProtectedLayout>
    )
    expect(screen.getByRole("heading", { name: "Staking" })).toBeInTheDocument()
    expect(screen.getByText(/Terms of Service/)).toBeInTheDocument()
  })

  it("loads portfolio history from the price chart API", async () => {
    const eth = findToken(sepolia.id, "ETH")
    const usdc = findToken(sepolia.id, "USDC")
    if (!eth || !usdc) throw new Error("missing tokens")
    expect(llamaCoinId(sepolia.id, eth)).toBe("coingecko:ethereum")
    expect(await fetchTokenPrices([])).toEqual({})
    expect(await fetchPriceHistory([], 7)).toEqual({})

    let calls = 0
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => {
        calls += 1
        if (calls > 2) return { ok: false, status: 503, json: async () => ({}) }
        if (String(url).includes("/prices/current/")) {
          return {
            ok: true,
            json: async () => ({
              coins: {
                "coingecko:ethereum": { price: 2500 },
                "sepolia:0xabc": { price: "nope" },
              },
            }),
          }
        }
        return {
          ok: true,
          json: async () => ({
            coins: {
              "coingecko:ethereum": {
                prices: [{ timestamp: 1_700_000_000, price: 1800 }],
              },
            },
          }),
        }
      })
    )

    const prices = await fetchTokenPrices([llamaCoinId(sepolia.id, eth)])
    expect(prices["coingecko:ethereum"]).toBe(2500)
    renderWithProviders(<HistoryProbe />)
    await waitFor(() => {
      expect(screen.getByTestId("history").textContent).not.toBe("none")
    })

    await expect(fetchTokenPrices(["coingecko:ethereum"])).rejects.toThrow(
      /token prices/
    )
    await expect(fetchPriceHistory(["coingecko:ethereum"], 30)).rejects.toThrow(
      /price history/
    )
    vi.unstubAllGlobals()
  })
})

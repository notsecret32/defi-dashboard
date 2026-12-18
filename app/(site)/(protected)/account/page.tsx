"use client"

import { Activity } from "@/features/account/components/activity"
import { BalanceCard } from "@/features/account/components/balance-card"
import { Profile } from "@/features/account/components/profile"
import { StakingCard } from "@/features/account/components/staking-card"
import { AssetsTable } from "@/features/portfolio/components/assets-table"
import { PortfolioChart } from "@/features/portfolio/components/portfolio-chart"
import { PortfolioSummary } from "@/features/portfolio/components/portfolio-summary"
import { usePortfolioBalances } from "@/features/portfolio/hooks/use-portfolio-balances"
import { useTokenPrices } from "@/features/portfolio/hooks/use-token-prices"
import { LogoutButton } from "@/features/wallet/components/logout-button"
import { Section } from "@/components/shared/section"
import { Container } from "@/components/shared/container"
import { PageHeading } from "@/components/shared/page-heading"

export default function AccountPage() {
  const { account, balances, isPending } = usePortfolioBalances()
  const tokens = balances.map((row) => row.token)
  const { priceOf } = useTokenPrices(account?.chainId, tokens)

  return (
    <Section space="sm">
      <Container className="flex flex-col gap-8">
        <PageHeading
          title="Portfolio"
          description="Live balances, USD value, and a chart from current holdings"
        />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] lg:gap-10">
          <aside className="flex flex-col gap-3 lg:sticky lg:top-28 lg:self-start">
            <BalanceCard />
            <LogoutButton />
          </aside>

          <div className="flex min-w-0 flex-col gap-8">
            <Profile />
            <PortfolioSummary
              address={account?.address}
              chainName={undefined}
              rows={balances}
              priceOf={priceOf}
              isPending={isPending}
            />
            <PortfolioChart
              chainId={account?.chainId}
              balances={balances}
              isBalancesPending={isPending}
            />
            <AssetsTable
              rows={balances}
              priceOf={priceOf}
              isPending={isPending}
            />
            <StakingCard />
            <Activity items={[]} />
          </div>
        </div>
      </Container>
    </Section>
  )
}

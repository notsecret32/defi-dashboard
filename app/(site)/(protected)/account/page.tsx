import { Profile } from "@/features/account/components/profile"
import { Activity } from "@/features/account/components/activity"
import { BalanceCard } from "@/features/account/components/balance-card"
import { StakingCard } from "@/features/account/components/staking-card"
import { Section } from "@/components/shared/section"
import { Container } from "@/components/shared/container"
import { PageHeading } from "@/components/shared/page-heading"
import { LogoutButton } from "@/features/wallet/components/logout-button"

export default function AccountPage() {
  return (
    <Section space="sm">
      <Container className="flex flex-col gap-8">
        <PageHeading
          title="Account"
          description="Wallet balance, staking summary, and recent activity"
        />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] lg:gap-10">
          <aside className="flex flex-col gap-3 lg:sticky lg:top-28 lg:self-start">
            <BalanceCard />
            <LogoutButton />
          </aside>

          <div className="flex min-w-0 flex-col gap-10">
            <Profile />
            <StakingCard />
            <Activity />
          </div>
        </div>
      </Container>
    </Section>
  )
}

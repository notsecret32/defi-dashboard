import { BalanceCard } from "@/features/account/components/balance-card"
import { Profile } from "@/features/account/components/profile"
import { StakingCard } from "@/features/account/components/staking-card"
import { Activity } from "@/features/account/components/activity"
// FIX: Using feature inside another feature is not a good idea
import { LogoutButton } from "@/features/wallet/components/logout-button"

export function AccountView() {
  return (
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
  )
}

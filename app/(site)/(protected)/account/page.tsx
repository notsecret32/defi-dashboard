import { Container } from "@/components/shared/container"
import { PageHeading } from "@/components/shared/page-heading"
import { Section } from "@/components/shared/section"
import { AccountView } from "@/features/account/components/account-view"

export default function AccountPage() {
  return (
    <Section space="sm">
      <Container className="flex flex-col gap-8">
        <PageHeading
          title="Account"
          description="Wallet balance, staking summary, and recent activity"
        />
        <AccountView />
      </Container>
    </Section>
  )
}

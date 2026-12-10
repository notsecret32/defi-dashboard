import { StakeFaq } from "@/features/account/components/stake-faq"
import { StakeForm } from "@/features/account/components/stake-form"
import { Section } from "@/components/shared/section"
import { Container } from "@/components/shared/container"
import { PageHeading } from "@/components/shared/page-heading"

export default function StakingPage() {
  return (
    <Section space="sm">
      <Container width="narrow" className="flex flex-col gap-6">
        <PageHeading title="Staking" />
        <StakeForm />
        <StakeFaq />
        <p className="text-center text-sm text-muted-foreground">
          By using the app, you confirm compliance with our Terms of Service.
        </p>
      </Container>
    </Section>
  )
}

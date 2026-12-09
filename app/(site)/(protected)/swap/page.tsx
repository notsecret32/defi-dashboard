import { Container } from "@/components/shared/container"
import { PageHeading } from "@/components/shared/page-heading"
import { Section } from "@/components/shared/section"
import { SwapForm } from "@/features/swap/components/swap-form"

export default function SwapPage() {
  return (
    <Section space="sm">
      <Container width="narrow" className="flex flex-col gap-6">
        <PageHeading
          title="DeFi Swap"
          description="Swap crypto tokens in a single transaction"
        />
        <SwapForm />
      </Container>
    </Section>
  )
}

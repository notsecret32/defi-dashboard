import { SwapForm } from "@/features/swap/components/swap-form"
import { Section } from "@/components/shared/section"
import { Container } from "@/components/shared/container"
import { PageHeading } from "@/components/shared/page-heading"

export default function SwapPage() {
  return (
    <Section space="sm">
      <Container width="narrow" className="flex flex-col gap-6">
        <PageHeading
          title="DeFi Swap"
          description="Quotes work in demo. Signing needs your wallet on Arbitrum or Base. Sepolia is for staking, not swaps."
          className="max-w-xl"
        />
        <SwapForm />
      </Container>
    </Section>
  )
}

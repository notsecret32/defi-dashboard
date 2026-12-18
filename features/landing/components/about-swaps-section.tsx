import Image from "next/image"
import Link from "next/link"

import { Container } from "@/components/shared/container"
import { Section } from "@/components/shared/section"
import { Button } from "@/components/ui/button"

export function AboutSwapsSection() {
  return (
    <Section className="relative px-6">
      <Container
        padded={false}
        className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
      >
        <div className="relative mx-auto w-full max-w-sm pt-2 pb-8">
          <div
            aria-hidden
            className="absolute inset-x-3 top-6 bottom-0 rounded-lg bg-white/10 shadow-2xl"
          />
          <div className="relative overflow-hidden rounded-lg border-4 border-foreground bg-card shadow-xl">
            <Image
              src="/landing/phone-swap.webp"
              alt="StenBit DeFi Swap interface"
              width={375}
              height={645}
              sizes="24rem"
              unoptimized
              className="block h-auto w-full"
            />
          </div>
        </div>

        <div
          className="animate-fade-up flex flex-col items-start gap-12"
          style={{ animationDelay: "120ms" }}
        >
          <div className="flex max-w-3xl flex-col gap-8">
            <h2 className="font-display text-4xl leading-none font-bold text-foreground sm:text-6xl md:text-7xl">
              Seamless
              <br />
              Cross-Chain
              <br />
              Swaps
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
              Swap on Arbitrum or Base with your own wallet. Demo can preview
              a quote, but only a connected wallet can sign. Staking uses free
              DTT on Sepolia, not real funds.
            </p>
          </div>

          <Button
            asChild
            size="lg"
            className="h-14 bg-primary px-8 text-lg font-medium tracking-wider text-primary-foreground uppercase hover:brightness-110"
          >
            <Link href="/swap">Swap now</Link>
          </Button>
        </div>
      </Container>
    </Section>
  )
}

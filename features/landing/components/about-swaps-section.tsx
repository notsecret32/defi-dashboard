import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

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
            className="absolute inset-x-3 top-6 bottom-0 rounded-2xl bg-white/10 shadow-2xl"
          />
          <div className="relative overflow-hidden rounded-2xl border-4 border-foreground bg-card shadow-xl">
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
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous"
              className="flex h-12 w-14 items-center justify-center rounded-2xl border-2 border-white/10 bg-secondary text-foreground transition-colors hover:bg-white/10"
            >
              <ChevronLeft className="size-6" />
            </button>
            <button
              type="button"
              aria-label="Next"
              className="flex h-12 w-14 items-center justify-center rounded-2xl border-2 border-white/10 bg-secondary text-foreground transition-colors hover:bg-white/10"
            >
              <ChevronRight className="size-6" />
            </button>
          </div>

          <div className="flex max-w-3xl flex-col gap-8">
            <h2 className="font-display text-4xl leading-none font-bold text-foreground sm:text-6xl md:text-7xl">
              Seamless
              <br />
              Cross-Chain
              <br />
              Swaps
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
              Easily and securely move and convert assets across all major
              blockchains with our platform. Our solution allows for smooth and
              reliable transfer of digital assets, providing flexible access to
              a variety of blockchains.
            </p>
          </div>

          <Button
            asChild
            size="lg"
            className="h-14 rounded-2xl bg-primary px-8 text-lg font-medium tracking-wider text-primary-foreground uppercase hover:brightness-110"
          >
            <Link href="/swap">Swap now</Link>
          </Button>
        </div>
      </Container>
    </Section>
  )
}

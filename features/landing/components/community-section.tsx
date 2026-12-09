import Image from "next/image"

import { Container } from "@/components/shared/container"
import { Section } from "@/components/shared/section"
import { ConnectButton } from "@/features/wallet/components/connect-button"

export function CommunitySection() {
  return (
    <Section className="relative overflow-hidden px-6">
      <Container
        padded={false}
        className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
      >
        <div className="relative z-10 flex flex-col items-start gap-12">
          <div className="flex flex-col gap-8">
            <h2 className="font-display text-4xl leading-none font-bold text-foreground sm:text-6xl md:text-7xl">
              With you every
              <br />
              step of the way
            </h2>
            <p className="max-w-2xl text-lg leading-7 text-muted-foreground md:text-xl">
              From your first crypto trade to your first NFT purchase,
              you&apos;ll have us to guide you through the process. No stupid
              questions. No sleepless nights.
            </p>
          </div>

          <ConnectButton />
        </div>

        <div className="relative mx-auto aspect-4/3 w-full max-w-xl lg:mx-0 lg:max-w-none">
          <div className="animate-float-slow absolute top-0 right-8 z-20 size-36 sm:right-12 sm:size-48 lg:size-64">
            <div
              aria-hidden
              className="absolute -inset-8 rounded-full bg-primary/35 blur-3xl"
            />
            <Image
              src="/landing/ton-coin.webp"
              alt="TON coin"
              width={320}
              height={320}
              className="relative size-full object-contain drop-shadow-2xl"
            />
          </div>

          <Image
            src="/landing/hand.webp"
            alt=""
            width={761}
            height={523}
            sizes="(min-width: 64rem) 40rem, 100vw"
            className="absolute right-0 bottom-0 z-10 h-auto w-11/12 object-contain object-bottom drop-shadow-xl"
          />
        </div>
      </Container>
    </Section>
  )
}

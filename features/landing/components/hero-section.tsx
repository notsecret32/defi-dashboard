import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Section } from "@/components/shared/section"
import { Button } from "@/components/ui/button"

const floatingIcons = [
  {
    src: "/landing/crypto-4.svg",
    className: "top-5 left-4 size-12 -rotate-6 sm:left-1/6 sm:size-14",
    delay: "0s",
  },
  {
    src: "/landing/crypto-blur.webp",
    className: "top-6 left-1/2 size-14 -rotate-12 blur-xs sm:size-16",
    delay: "0.8s",
  },
  {
    src: "/landing/crypto-5.svg",
    className: "top-4 right-6 size-12 -rotate-6 sm:right-1/5 sm:size-14",
    delay: "0.4s",
  },
  {
    src: "/landing/crypto-2.svg",
    className: "bottom-6 left-6 size-12 -rotate-6 sm:left-1/5 sm:size-14",
    delay: "1.4s",
  },
  {
    src: "/landing/crypto-3.svg",
    className: "right-3 bottom-16 size-14 -rotate-12 sm:right-10 sm:bottom-20",
    delay: "1s",
  },
  {
    src: "/landing/crypto-1.svg",
    className: "right-1/4 bottom-5 size-12 -rotate-6 sm:right-1/3 sm:size-14",
    delay: "1.8s",
  },
] as const

export function HeroSection() {
  return (
    <Section
      space="none"
      className="relative isolate overflow-hidden px-6 pt-28 pb-24 md:pt-32 md:pb-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-15"
      >
        <Image
          src="/landing/hero-texture.webp"
          alt=""
          fill
          sizes="100vw"
          className="-scale-y-100 rotate-180 object-cover object-center"
        />
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-0 z-10">
        {floatingIcons.map((icon) =>
          icon.src.endsWith(".svg") ? (
            // Plain img: next/image sanitizes SVG filters and the icons disappear.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={icon.src}
              src={icon.src}
              alt=""
              width={56}
              height={56}
              className={`animate-float-slow absolute object-contain ${icon.className}`}
              style={{ animationDelay: icon.delay }}
            />
          ) : (
            <Image
              key={icon.src}
              src={icon.src}
              alt=""
              width={64}
              height={64}
              className={`animate-float-slow absolute object-contain ${icon.className}`}
              style={{ animationDelay: icon.delay }}
            />
          )
        )}
      </div>

      <div className="animate-fade-up relative z-20 mx-auto flex w-fit max-w-full flex-col items-center gap-12 text-center">
        <div className="flex flex-col items-center gap-6">
          <h1 className="max-w-full font-display text-4xl leading-none font-bold tracking-tight text-balance text-foreground sm:text-6xl md:text-8xl">
            Swap like a pro
          </h1>
          <p className="max-w-full font-display text-2xl font-bold text-balance text-foreground sm:text-5xl md:text-6xl md:whitespace-nowrap">
            Anytime. Anywhere
          </p>
          <p className="max-w-2xl text-lg leading-8 text-muted-foreground md:text-2xl">
            Our integrate service system guarantees
            <br className="hidden sm:block" /> the ease of investing in crypto
            assets
          </p>
        </div>

        <Button
          asChild
          size="lg"
          className="h-14 border-0 bg-primary px-8 text-lg font-medium tracking-wider text-primary-foreground uppercase shadow-xl shadow-primary/40 transition-transform hover:scale-105 hover:brightness-110"
        >
          <Link href="/swap">
            Get started
            <ArrowRight className="size-5" aria-hidden />
          </Link>
        </Button>
      </div>
    </Section>
  )
}

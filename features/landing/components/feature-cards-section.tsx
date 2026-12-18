import Link from "next/link"
import { Code2, Diamond, Shield, Wallet } from "lucide-react"

import { Container } from "@/components/shared/container"
import { Section } from "@/components/shared/section"
import { cn } from "@/lib/utils"

const cards = [
  {
    title: "Demo",
    body: "Browse a public wallet with live balances. Nothing is signed.",
    href: "/account",
    link: "Open portfolio",
    tint: "bg-chart-4/10",
    iconClass: "text-chart-4/25",
    Icon: Diamond,
  },
  {
    title: "Open Source",
    body: "The interface is open source. Read the contracts and the app code.",
    href: "https://github.com/notsecret32/defi-dashboard",
    link: "View source",
    tint: "bg-primary/10",
    iconClass: "text-primary/25",
    Icon: Code2,
  },
  {
    title: "Your keys",
    body: "Swaps and stakes are signed in your wallet. This app never holds funds.",
    href: "/swap",
    link: "Try a swap",
    tint: "bg-chart-2/10",
    iconClass: "text-chart-2/25",
    Icon: Shield,
  },
  {
    title: "Sepolia staking",
    body: "Mint free DTT on testnet and stake it. Mainnet funds are not used.",
    href: "/staking",
    link: "Open staking",
    tint: "bg-chart-5/10",
    iconClass: "text-chart-5/25",
    Icon: Wallet,
  },
] as const

export function FeatureCardsSection() {
  return (
    <Section space="tight" className="px-6">
      <Container padded={false} className="relative">
        <div
          aria-hidden
          className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-lg bg-primary"
        />
        <div className="relative rounded-lg border-2 border-white bg-background p-4 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
            {cards.map((card) => (
              <article
                key={card.title}
                className={cn(
                  "relative flex min-h-72 flex-col overflow-hidden rounded-lg border-4 border-white/10 p-7 transition-transform hover:-translate-y-1",
                  card.tint
                )}
              >
                <div className="flex flex-col gap-4">
                  <h3 className="font-display text-2xl font-bold text-foreground">
                    {card.title}
                  </h3>
                  <p className="text-base leading-normal text-muted-foreground">
                    {card.body}
                  </p>
                </div>

                <div className="mt-auto flex items-end justify-between pt-10">
                  <Link
                    href={card.href}
                    {...(card.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="text-base text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
                  >
                    {card.link}
                  </Link>
                  <card.Icon
                    className={cn("size-14 shrink-0", card.iconClass)}
                    strokeWidth={1.25}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}

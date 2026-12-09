import Image from "next/image"
import Link from "next/link"
import { AtSign, Code2, Send, X } from "lucide-react"

import { Container } from "@/components/shared/container"
import { footerLinks } from "@/config/navigation"

const social = [
  {
    label: "GitHub",
    icon: Code2,
    href: "https://github.com/notsecret32/defi-dashboard",
  },
  { label: "LinkedIn", icon: AtSign, href: "#" },
  { label: "Telegram", icon: Send, href: "#" },
  { label: "X", icon: X, href: "#" },
] as const

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-72 w-full max-w-2xl opacity-20 blur-3xl"
      >
        <div className="absolute top-0 left-0 size-44 bg-linear-to-b from-chart-2 to-chart-2/40" />
        <div className="absolute top-0 left-36 size-44 bg-linear-to-b from-chart-3 to-chart-3/40" />
        <div className="absolute top-28 left-0 size-44 bg-linear-to-b from-chart-4 to-chart-4/40" />
        <div className="absolute top-28 left-36 size-44 bg-linear-to-b from-chart-5 to-chart-5/40" />
      </div>

      <Container className="relative flex h-24 items-center justify-between gap-4">
        <Link href="/" aria-label="StenBit home" className="shrink-0">
          <Image
            src="/landing/diamond.svg"
            alt=""
            width={40}
            height={40}
            className="size-10"
          />
        </Link>

        <nav className="hidden items-center gap-0.5 md:flex">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-2xl px-5 py-3 text-sm tracking-wider text-foreground uppercase transition-colors hover:bg-white/5"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {social.map(({ label, icon: Icon, href }) => (
            <Link
              key={label}
              href={href}
              aria-label={label}
              className="flex size-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
            >
              <Icon className="size-4" />
            </Link>
          ))}
        </div>
      </Container>
    </footer>
  )
}

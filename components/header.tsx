import Image from "next/image"
import Link from "next/link"
import { Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeaderNavigation } from "@/components/header-navigation"

export function Header() {
  return (
    <header className="relative z-50 h-24 w-full">
      <div className="relative mx-auto flex h-full w-full max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          aria-label="DeFi Dashboard home"
          className="relative z-10 flex h-full shrink-0 items-center"
        >
          <Image
            src="/landing/logo.webp"
            alt="DeFi Dashboard"
            width={1634}
            height={370}
            priority
            sizes="20rem"
            className="block h-20 w-auto"
          />
        </Link>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <HeaderNavigation />
        </div>
        <Button
          variant="outline"
          size="lg"
          className="relative z-10 hidden h-12 rounded-2xl border-white bg-white/5 px-6 text-sm font-medium tracking-wider text-foreground uppercase hover:bg-white/10 sm:inline-flex dark:border-white dark:bg-white/5 dark:text-foreground dark:hover:bg-white/10"
        >
          <Wallet className="size-5" />
          Connect
        </Button>
      </div>
    </header>
  )
}

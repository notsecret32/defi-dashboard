import Image from "next/image"
import Link from "next/link"
import { Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeaderNavigation } from "@/components/header-navigation"

export function Header() {
  return (
    <header className="relative z-50 h-20 w-full">
      <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          aria-label="StenBit home"
          className="flex shrink-0 items-center"
        >
          <Image
            src="/landing/logo.webp"
            alt=""
            width={1983}
            height={793}
            priority
            sizes="15rem"
            className="h-12 w-auto"
          />
        </Link>

        <HeaderNavigation />

        <Button
          variant="outline"
          size="lg"
          className="hidden h-12 rounded-2xl border-white bg-white/5 px-6 text-sm font-medium tracking-wider text-foreground uppercase hover:bg-white/10 sm:inline-flex dark:border-white dark:bg-white/5 dark:text-foreground dark:hover:bg-white/10"
        >
          <Wallet className="size-5" />
          Connect
        </Button>
      </div>
    </header>
  )
}

import Image from "next/image"
import Link from "next/link"
import { Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeaderNavigation } from "@/components/header-navigation"

export function Header() {
  return (
    <header className="h-20 w-full">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        <Link href="/" aria-label="Go to homepage">
          <Image
            src="/logo.webp"
            alt="DeFi Dashboard"
            width={1983}
            height={793}
            priority
            className="h-16 w-auto"
          />
        </Link>

        <HeaderNavigation />

        <Button variant="outline" size="lg">
          <Wallet />
          Connect
        </Button>
      </div>
    </header>
  )
}

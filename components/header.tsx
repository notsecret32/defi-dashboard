import Image from "next/image"
import Link from "next/link"
import { Button } from "./ui/button"
import { Wallet } from "lucide-react"

export function Header() {
  return (
    <header className="h-20 w-full">
      <div className="flex items-center justify-between">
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

        <nav>
          <ul className="flex items-center gap-0.5 rounded-2xl bg-card p-3">
            <li>
              <Link href="/swap">Swap</Link>
            </li>
            <li>
              <Link href="/staking">Staking</Link>
            </li>
          </ul>
        </nav>

        <Button variant="outline" size="lg">
          <Wallet />
          Connect
        </Button>
      </div>
    </header>
  )
}

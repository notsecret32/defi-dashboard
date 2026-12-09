import Image from "next/image"
import Link from "next/link"
import { HeaderNavigation } from "@/components/header-navigation"
import { ConnectButton } from "@/features/wallet/components/connect-button"

export function Header() {
  return (
    <header className="relative z-10 h-24 w-full">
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

        <ConnectButton />
      </div>
    </header>
  )
}

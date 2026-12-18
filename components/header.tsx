import Image from "next/image"
import Link from "next/link"

import { DemoButton } from "@/components/demo-button"
import { Container } from "@/components/shared/container"
import { HeaderNavigation } from "@/components/header-navigation"
import { ConnectButton } from "@/features/wallet/components/connect-button"
import { FaucetButton } from "@/features/staking/components/faucet-button"
import { NetworkSwitcher } from "@/features/wallet/components/network-switcher"

export function Header() {
  return (
    <header className="relative z-10 w-full">
      <Container className="relative flex h-16 items-center justify-between gap-2 sm:h-24">
        <Link
          href="/"
          aria-label="DeFi Dashboard home"
          className="relative z-10 flex h-full min-w-0 shrink items-center"
        >
          <Image
            src="/landing/logo.webp"
            alt="DeFi Dashboard"
            width={1634}
            height={370}
            priority
            className="block h-7 w-auto sm:h-10"
          />
        </Link>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <HeaderNavigation />
        </div>

        <div className="relative z-10 flex shrink-0 items-center justify-end gap-1.5 sm:gap-3">
          <FaucetButton />
          <NetworkSwitcher />
          <DemoButton />
          <ConnectButton variant="outline" />
        </div>
      </Container>

      <Container className="pb-3 lg:hidden">
        <HeaderNavigation mobile />
      </Container>
    </header>
  )
}

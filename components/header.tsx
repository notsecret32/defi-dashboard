import Image from "next/image"
import Link from "next/link"

import { DemoButton } from "@/components/demo-button"
import { HeaderNavigation } from "@/components/header-navigation"
import { Container } from "@/components/shared/container"
import { ConnectButton } from "@/features/wallet/components/connect-button"
import { NetworkSwitcher } from "@/features/wallet/components/network-switcher"

export function Header() {
  return (
    <header className="relative z-20 w-full">
      <Container className="relative flex h-16 items-center sm:h-20">
        <div className="flex min-w-0 flex-1 items-center">
          <Link
            href="/"
            aria-label="DeFi Dashboard home"
            className="flex h-full items-center"
          >
            <Image
              src="/landing/logo.webp"
              alt="DeFi Dashboard"
              width={1634}
              height={370}
              priority
              className="block h-7 w-auto sm:h-9"
            />
          </Link>
        </div>

        <div className="pointer-events-none absolute inset-0 hidden items-center justify-center lg:flex">
          <div className="pointer-events-auto">
            <HeaderNavigation />
          </div>
        </div>

        <div className="relative z-10 flex min-w-0 flex-1 items-center justify-end gap-1.5 sm:gap-2 lg:max-w-[calc(50%-9.5rem)]">
          <NetworkSwitcher />
          <DemoButton />
          <ConnectButton variant="outline" compact />
        </div>
      </Container>

      <Container className="pb-3 lg:hidden">
        <HeaderNavigation mobile />
      </Container>
    </header>
  )
}

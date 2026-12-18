"use client"

import { NetworkSwitcher } from "@/features/wallet/components/network-switcher"
import { useSession } from "@/providers/session-provider"

export function UnsupportedNetwork({
  children,
}: {
  children: React.ReactNode
}) {
  const { capabilities } = useSession()

  if (!capabilities.needsNetworkSwitch) return children

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-start gap-4 px-6 py-16">
      <h1 className="font-display text-3xl font-semibold tracking-tight">
        Unsupported network
      </h1>
      <p className="text-muted-foreground">
        This app reads Arbitrum, Base, and Sepolia. Switch network to load
        balances and send transactions.
      </p>
      <NetworkSwitcher />
    </div>
  )
}

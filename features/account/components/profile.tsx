"use client"

import { User } from "lucide-react"

import { DEMO_LABEL } from "@/constants/web3"
import { formatAddress } from "@/lib/format"
import { useSession } from "@/providers/session-provider"

export function Profile() {
  const { session, chain, capabilities } = useSession()
  const address =
    session.kind === "wallet" || session.kind === "demo"
      ? session.address
      : null

  return (
    <div className="flex items-center gap-4 sm:gap-6">
      <div
        className="flex size-20 shrink-0 items-center justify-center rounded-lg bg-white/5 sm:size-28"
        aria-hidden
      >
        <User className="size-10 text-muted-foreground sm:size-12" />
      </div>

      <div className="min-w-0">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {capabilities.isDemo ? "Demo wallet" : "Your wallet"}
        </h2>
        <p className="mt-1 truncate text-sm text-muted-foreground sm:text-base">
          {capabilities.isDemo ? `${DEMO_LABEL} · read-only · ` : ""}
          {address ? formatAddress(address, 8, 6) : "Not connected"}
          {chain
            ? ` · ${chain.name} · ${chain.tier === "testnet" ? "testnet" : "mainnet"}`
            : ""}
        </p>
      </div>
    </div>
  )
}

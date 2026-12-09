"use client"

import { User } from "lucide-react"
import { useConnection } from "wagmi"

import { formatAddress } from "@/lib/format"

export function Profile() {
  const { address } = useConnection()
  const name = address ? formatAddress(address, 4, 4) : "Wallet"

  return (
    <div className="flex items-center gap-4 sm:gap-6">
      <div
        className="flex size-20 shrink-0 items-center justify-center rounded-lg bg-white/5 sm:size-28"
        aria-hidden
      >
        <User className="size-10 text-muted-foreground sm:size-12" />
      </div>

      <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
        {name}
      </h2>
    </div>
  )
}

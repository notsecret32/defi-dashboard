"use client"

import { Loader2, Wallet } from "lucide-react"
import { useAppKit } from "@reown/appkit/react"
import { useConnection } from "wagmi"

import { Button } from "@/components/ui/button"
import { formatAddress } from "@/lib/format"
import { cn } from "@/lib/utils"

export function ConnectButton() {
  const { open } = useAppKit()
  const { address, isConnected, status } = useConnection()

  const isSettling = status === "connecting" || status === "reconnecting"
  const isReady = Boolean(address) || (isConnected && !isSettling)
  const isPending = !isReady && isSettling

  const label = isReady
    ? address
      ? formatAddress(address)
      : "Account"
    : isPending
      ? "Connecting…"
      : "Connect"

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className={cn(
        "relative z-10 hidden h-12 min-w-42 rounded-2xl border-white bg-white/5 px-6 text-sm font-medium tracking-wider text-foreground hover:bg-white/10 sm:inline-flex dark:border-white dark:bg-white/5 dark:text-foreground dark:hover:bg-white/10",
        isReady ? "normal-case" : "uppercase"
      )}
      onClick={() => {
        if (isPending) return
        open({ view: isReady ? "Account" : "Connect" })
      }}
      disabled={isPending}
      aria-busy={isSettling}
      aria-label={label}
    >
      {isPending ? (
        <Loader2 className="size-5 animate-spin" aria-hidden />
      ) : (
        <Wallet className="size-5" aria-hidden />
      )}
      <span className={isPending ? "sr-only" : "tabular-nums"}>{label}</span>
    </Button>
  )
}

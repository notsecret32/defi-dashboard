"use client"

import { useState } from "react"
import { Check, Copy, Wallet } from "lucide-react"
import { useConnection } from "wagmi"

import { Panel } from "@/components/shared/panel"
import { Button } from "@/components/ui/button"
import { formatAddress } from "@/lib/format"

export function BalanceCard() {
  const { address } = useConnection()
  const [copied, setCopied] = useState(false)

  const shortAddress = address ? formatAddress(address) : "—"

  const copyAddress = async () => {
    if (!address) return

    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {}
  }

  return (
    <Panel className="flex items-center gap-3 rounded-lg px-4 py-3">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white/5">
        <Wallet className="size-5 text-primary" aria-hidden />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-base font-semibold tabular-nums text-foreground">
          2800 TON
        </p>
        <p className="truncate text-sm text-muted-foreground tabular-nums">
          {shortAddress}
        </p>
      </div>

      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={copyAddress}
        disabled={!address}
        aria-label={copied ? "Address copied" : "Copy wallet address"}
      >
        {copied ? (
          <Check className="size-4 text-chart-3" aria-hidden />
        ) : (
          <Copy className="size-4" aria-hidden />
        )}
      </Button>
    </Panel>
  )
}

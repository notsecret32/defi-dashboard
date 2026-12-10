"use client"

import { Copy, Wallet } from "lucide-react"

import { Panel } from "@/components/shared/panel"
import { Button } from "@/components/ui/button"

export function BalanceCard() {
  return (
    <Panel className="flex items-center gap-3 px-4 py-3">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white/5">
        <Wallet className="size-5 text-primary" aria-hidden />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-base font-semibold tabular-nums text-foreground">
          2800 TON
        </p>
        <p className="truncate text-sm text-muted-foreground tabular-nums">—</p>
      </div>

      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        disabled
        aria-label="Copy wallet address"
      >
        <Copy className="size-4" aria-hidden />
      </Button>
    </Panel>
  )
}

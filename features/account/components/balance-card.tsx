"use client"

import { Copy, Wallet } from "lucide-react"

import { useToast } from "@/components/toast-provider"
import { Panel } from "@/components/shared/panel"
import { Button } from "@/components/ui/button"
import { formatAddress, formatUSD } from "@/lib/format"

type BalanceCardProps = {
  total: number
  address?: string
  isPending: boolean
}

export function BalanceCard({ total, address, isPending }: BalanceCardProps) {
  const { push } = useToast()

  const copyAddress = async () => {
    if (!address) return
    try {
      await navigator.clipboard.writeText(address)
      push({
        title: "Address copied",
        description: address,
        tone: "success",
      })
    } catch {
      push({
        title: "Could not copy the address",
        description: "Copy it from your wallet instead.",
        tone: "error",
      })
    }
  }

  return (
    <Panel className="flex items-center gap-3 px-4 py-3">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white/5">
        <Wallet className="size-5 text-primary" aria-hidden />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-base font-semibold text-foreground tabular-nums">
          {isPending ? "…" : formatUSD(total)}
        </p>
        <p className="truncate text-sm text-muted-foreground">
          {address ? formatAddress(address) : "No wallet"}
        </p>
      </div>

      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        disabled={!address}
        aria-label="Copy wallet address"
        icon={<Copy className="size-4" aria-hidden />}
        onClick={copyAddress}
      />
    </Panel>
  )
}

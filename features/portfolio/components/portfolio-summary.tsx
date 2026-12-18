"use client"

import { Copy } from "lucide-react"

import { Panel } from "@/components/shared/panel"
import { Skeleton } from "@/components/shared/skeleton"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/toast-provider"
import { formatAddress, formatUSD } from "@/lib/format"

type PortfolioSummaryProps = {
  total: number
  address?: string
  chainName?: string
  isPending: boolean
}

export function PortfolioSummary({
  total,
  address,
  chainName,
  isPending,
}: PortfolioSummaryProps) {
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
    <Panel className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm text-muted-foreground">
          {chainName ? chainName : "Portfolio"}
        </p>
        {isPending ? (
          <Skeleton className="mt-2 h-10 w-40" />
        ) : (
          <p className="font-display text-4xl font-semibold tracking-tight tabular-nums">
            {formatUSD(total)}
          </p>
        )}
      </div>

      {address ? (
        <div className="flex items-center gap-2">
          <p className="font-mono text-sm text-muted-foreground">
            {formatAddress(address)}
          </p>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Copy wallet address"
            icon={<Copy className="size-4" aria-hidden />}
            onClick={copyAddress}
          />
        </div>
      ) : null}
    </Panel>
  )
}

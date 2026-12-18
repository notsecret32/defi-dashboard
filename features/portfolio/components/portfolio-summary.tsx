"use client"

import { Copy } from "lucide-react"
import { formatUnits } from "viem"

import { Panel } from "@/components/shared/panel"
import { Skeleton } from "@/components/shared/skeleton"
import { Button } from "@/components/ui/button"
import { TokenBalance } from "@/features/portfolio/hooks/use-portfolio-balances"
import { formatAddress, formatUSD } from "@/lib/format"
import { useToast } from "@/components/toast-provider"

type PortfolioSummaryProps = {
  address?: string
  chainName?: string
  rows: TokenBalance[]
  priceOf: (token: TokenBalance["token"]) => number | null
  isPending: boolean
}

export function PortfolioSummary({
  address,
  chainName,
  rows,
  priceOf,
  isPending,
}: PortfolioSummaryProps) {
  const { push } = useToast()

  const total = rows.reduce((sum, row) => {
    const price = priceOf(row.token)
    if (price == null) return sum
    return sum + Number(formatUnits(row.balance, row.token.decimals)) * price
  }, 0)

  const copyAddress = async () => {
    if (!address) return
    await navigator.clipboard.writeText(address)
    push({ title: "Address copied", tone: "success" })
  }

  return (
    <Panel className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm text-muted-foreground">
          Portfolio {chainName ? `· ${chainName}` : ""}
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

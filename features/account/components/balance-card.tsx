"use client"

import { Copy, Wallet } from "lucide-react"
import { formatUnits } from "viem"

import { useToast } from "@/components/toast-provider"
import { Panel } from "@/components/shared/panel"
import { Button } from "@/components/ui/button"
import { usePortfolioBalances } from "@/features/portfolio/hooks/use-portfolio-balances"
import { useTokenPrices } from "@/features/portfolio/hooks/use-token-prices"
import { formatAddress, formatUSD } from "@/lib/format"
import { useSession } from "@/providers/session-provider"

export function BalanceCard() {
  const { push } = useToast()
  const { session } = useSession()
  const { account, balances, isPending } = usePortfolioBalances()
  const tokens = balances.map((row) => row.token)
  const { priceOf } = useTokenPrices(account?.chainId, tokens)

  const total = balances.reduce((sum, row) => {
    const price = priceOf(row.token)
    if (price == null) return sum
    return sum + Number(formatUnits(row.balance, row.token.decimals)) * price
  }, 0)

  const address =
    session.kind === "wallet" || session.kind === "demo"
      ? session.address
      : undefined

  const copyAddress = async () => {
    if (!address) return
    await navigator.clipboard.writeText(address)
    push({ title: "Address copied", tone: "success" })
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

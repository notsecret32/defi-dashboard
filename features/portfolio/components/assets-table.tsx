"use client"

import { EmptyState } from "@/components/shared/empty-state"
import { Panel } from "@/components/shared/panel"
import { Skeleton } from "@/components/shared/skeleton"
import { TokenIcon } from "@/components/shared/token-icon"
import { TokenBalance } from "@/features/portfolio/hooks/use-portfolio-balances"
import {
  formatPercent,
  formatTokenAmount,
  formatUSD,
  tokenUsd,
} from "@/lib/format"

type AssetsTableProps = {
  rows: TokenBalance[]
  priceOf: (token: TokenBalance["token"]) => number | null
  isPending: boolean
}

export function AssetsTable({ rows, priceOf, isPending }: AssetsTableProps) {
  if (isPending) {
    return (
      <Panel className="flex flex-col gap-3 p-5">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </Panel>
    )
  }

  const visible = rows.filter((row) => row.balance > 0n)
  let total = 0
  for (const row of visible) {
    total += tokenUsd(row.balance, row.token.decimals, priceOf(row.token)) ?? 0
  }

  if (visible.length === 0) {
    return (
      <EmptyState
        title="No tokens yet"
        description="This wallet has no balance in the tracked tokens on the selected network."
      />
    )
  }

  return (
    <Panel className="overflow-hidden p-0">
      <ul className="sm:hidden">
        {visible.map((row) => {
          const price = priceOf(row.token)
          const usd = tokenUsd(row.balance, row.token.decimals, price)

          return (
            <li
              key={row.token.symbol}
              className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 last:border-b-0"
            >
              <div className="flex min-w-0 items-center gap-3">
                <TokenIcon symbol={row.token.symbol} color={row.token.color} />
                <div className="min-w-0">
                  <p className="font-medium text-foreground">
                    {row.token.symbol}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {formatTokenAmount(row.balance, row.token.decimals)}
                  </p>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-sm font-medium text-foreground tabular-nums">
                  {formatUSD(usd)}
                </p>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {formatUSD(price)}
                </p>
              </div>
            </li>
          )
        })}
      </ul>

      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full min-w-[36rem] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="px-4 py-3 font-medium">Asset</th>
              <th className="px-4 py-3 font-medium">Balance</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Value</th>
              <th className="px-4 py-3 text-right font-medium">Share</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => {
              const price = priceOf(row.token)
              const usd = tokenUsd(row.balance, row.token.decimals, price)
              const share = total > 0 && usd != null ? (usd / total) * 100 : 0

              return (
                <tr
                  key={row.token.symbol}
                  className="border-b border-border last:border-b-0"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <TokenIcon
                        symbol={row.token.symbol}
                        color={row.token.color}
                      />
                      <div>
                        <p className="font-medium text-foreground">
                          {row.token.symbol}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {row.token.name}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-foreground tabular-nums">
                    {formatTokenAmount(row.balance, row.token.decimals)}
                  </td>
                  <td className="px-4 py-3 text-foreground tabular-nums">
                    {formatUSD(price)}
                  </td>
                  <td className="px-4 py-3 text-foreground tabular-nums">
                    {formatUSD(usd)}
                  </td>
                  <td className="px-4 py-3 text-right text-foreground tabular-nums">
                    {formatPercent(share)}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Panel>
  )
}

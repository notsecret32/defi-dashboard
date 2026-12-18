"use client"

import { useState } from "react"
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { Panel } from "@/components/shared/panel"
import { Skeleton } from "@/components/shared/skeleton"
import { Button } from "@/components/ui/button"
import { TokenBalance } from "@/features/portfolio/hooks/use-portfolio-balances"
import { usePortfolioHistory } from "@/features/portfolio/hooks/use-portfolio-history"
import { formatUSD } from "@/lib/format"
import { SupportedChainId } from "@/types/web3"

type PortfolioChartProps = {
  chainId: SupportedChainId | undefined
  balances: TokenBalance[]
  isBalancesPending: boolean
}

export function PortfolioChart({
  chainId,
  balances,
  isBalancesPending,
}: PortfolioChartProps) {
  const [span, setSpan] = useState<7 | 30>(7)
  const history = usePortfolioHistory(chainId, balances, span)
  const hasBalance = balances.some((row) => row.balance > 0n)

  return (
    <Panel className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-2xl font-semibold tracking-tight">
          Value
        </h3>
        <div className="flex gap-2">
          {([7, 30] as const).map((option) => (
            <Button
              key={option}
              type="button"
              size="sm"
              variant={span === option ? "default" : "secondary"}
              onClick={() => setSpan(option)}
            >
              {option}d
            </Button>
          ))}
        </div>
      </div>

      {isBalancesPending || (hasBalance && history.isPending) ? (
        <Skeleton className="h-56 w-full" />
      ) : !hasBalance || (history.data?.length ?? 0) === 0 ? (
        <p className="flex h-56 items-center text-sm text-muted-foreground">
          Chart appears after this wallet holds a priced token.
        </p>
      ) : (
        <div className="h-56 w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={history.data}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fill: "#b0b7c2", fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                minTickGap={24}
              />
              <YAxis
                tick={{ fill: "#b0b7c2", fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                width={72}
                tickFormatter={(value: number) => formatUSD(value)}
              />
              <Tooltip
                formatter={(value) => formatUSD(Number(value))}
                contentStyle={{
                  background: "#1a1a1f",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 12,
                }}
                labelStyle={{ color: "#eaecef" }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#ffd029"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </Panel>
  )
}

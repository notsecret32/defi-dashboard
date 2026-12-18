"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { sepolia } from "viem/chains"

import { Panel } from "@/components/shared/panel"
import { Separator } from "@/components/ui/separator"
import { useStakingInfo } from "@/features/staking/hooks/use-staking-info"
import { formatPercent, formatTokenAmount } from "@/lib/format"
import { useSession } from "@/providers/session-provider"

export function StakingCard() {
  const { chain } = useSession()
  const info = useStakingInfo()
  const onSepolia = chain?.id === sepolia.id
  const apy = Number(info.apyBps) / 100

  const rows = onSepolia
    ? [
        {
          label: "Your stake",
          value: info.deployment
            ? `${formatTokenAmount(info.staked, 18)} DTT`
            : "Pool not deployed",
        },
        {
          label: "Pending rewards",
          value: info.deployment
            ? `${formatTokenAmount(info.reward, 18)} DTT`
            : "—",
        },
        {
          label: "APY",
          value: info.deployment ? formatPercent(apy) : "—",
        },
      ]
    : [{ label: "Network", value: "Switch to Sepolia" }]

  return (
    <Panel className="flex flex-col gap-5 px-5 py-5">
      <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground">
        Staking
      </h3>

      <div className="flex flex-col gap-3">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-4 text-sm"
          >
            <span className="text-muted-foreground">{row.label}</span>
            <span className="font-medium text-foreground tabular-nums">
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <Separator />

      <Link
        href="/staking"
        className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-primary uppercase transition-colors hover:brightness-110"
      >
        My Stake
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </Panel>
  )
}

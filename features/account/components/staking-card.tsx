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

  return (
    <Panel className="flex flex-col gap-5 px-5 py-5">
      <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground">
        Staking
      </h3>

      {onSepolia ? (
        <div className="flex flex-col gap-3 text-sm">
          <Row
            label="Your stake"
            value={`${formatTokenAmount(info.staked, 18)} DTT`}
          />
          <Row
            label="Pending rewards"
            value={`${formatTokenAmount(info.reward, 18)} DTT`}
          />
          <Row label="APY" value={formatPercent(Number(info.apyBps) / 100)} />
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          Staking is on Sepolia testnet, not {chain?.name ?? "this network"}.
          Open staking and switch networks to mint free DTT.
        </p>
      )}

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

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-foreground tabular-nums">{value}</span>
    </div>
  )
}

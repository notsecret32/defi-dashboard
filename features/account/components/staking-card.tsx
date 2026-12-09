import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Panel } from "@/components/shared/panel"
import { Separator } from "@/components/ui/separator"

const ROWS = [
  { label: "Total Staked:", value: "$866.322" },
  { label: "Total rewards:", value: "$22.69" },
] as const

export function StakingCard() {
  return (
    <Panel className="flex flex-col gap-5 rounded-lg px-5 py-5">
      <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground">
        Staking
      </h3>

      <div className="flex flex-col gap-3">
        {ROWS.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-4 text-sm"
          >
            <span className="text-muted-foreground">{row.label}</span>
            <span className="font-medium tabular-nums text-foreground">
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

import { Panel } from "@/components/shared/panel"

type DetailRow = {
  label: string
  value: string
  valueClassName?: string
}

type StakeDetailsProps = {
  rows: DetailRow[]
}

export function StakeDetails({ rows }: StakeDetailsProps) {
  return (
    <Panel>
      <p className="text-sm font-medium text-foreground">Details:</p>

      <dl className="mt-4 space-y-3">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-start justify-between gap-4 text-sm"
          >
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd
              className={
                row.valueClassName ?? "text-right text-foreground tabular-nums"
              }
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </Panel>
  )
}

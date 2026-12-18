import { Panel } from "@/components/shared/panel"

type DetailRow = {
  label: string
  value: string
  valueClassName?: string
}

type SwapDetailsProps = {
  rows: DetailRow[]
}

export function SwapDetails({ rows }: SwapDetailsProps) {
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
                row.valueClassName ??
                "min-w-0 text-right break-words text-foreground tabular-nums"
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

import { Info } from "lucide-react"

import { Panel } from "@/components/shared/panel"

type ActivityItem = {
  pair: string
  kind: string
  detail: string
  date: string
  time: string
}

type ActivityProps = {
  items?: ActivityItem[]
}

export function Activity({ items = [] }: ActivityProps) {
  const isEmpty = items.length === 0

  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground">
        Last Activity
      </h3>

      {isEmpty ? (
        <Panel className="flex min-h-40 flex-col items-center justify-center gap-3 px-5 py-8">
          <div className="flex size-10 items-center justify-center rounded-full bg-chart-4/20 text-chart-4">
            <Info className="size-5" aria-hidden />
          </div>
          <p className="text-sm font-medium text-foreground">
            No activity in this view
          </p>
          <p className="max-w-sm text-center text-sm text-muted-foreground">
            Confirmed swaps and stakes are in your wallet and on the explorer.
            This list does not index them yet.
          </p>
        </Panel>
      ) : (
        <Panel className="flex flex-col gap-0 overflow-hidden p-0">
          {items.map((item) => (
            <div
              key={`${item.pair}-${item.time}`}
              className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 last:border-b-0"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="truncate font-medium text-foreground">
                    {item.pair}
                  </p>
                  <span className="rounded-md bg-chart-4/15 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-chart-4 uppercase">
                    {item.kind}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.detail}
                </p>
              </div>

              <div className="shrink-0 text-right text-xs text-muted-foreground tabular-nums">
                <p>{item.date}</p>
                <p>{item.time}</p>
              </div>
            </div>
          ))}
        </Panel>
      )}
    </div>
  )
}

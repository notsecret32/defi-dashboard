import { Info } from "lucide-react"

import { Panel } from "@/components/shared/panel"

type EmptyStateProps = {
  title: string
  description?: string
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <Panel className="flex min-h-40 flex-col items-center justify-center gap-2 px-5 py-8 text-center">
      <div className="flex size-10 items-center justify-center rounded-full bg-white/5 text-muted-foreground">
        <Info className="size-5" aria-hidden />
      </div>
      <p className="text-sm font-medium text-foreground">{title}</p>
      {description ? (
        <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
      ) : null}
    </Panel>
  )
}

import { cn } from "@/lib/utils"

type PanelProps = React.ComponentProps<"div">

/** Soft bordered surface used for settings, details, and similar blocks. */
export function Panel({ className, ...props }: PanelProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-border bg-card/60 px-4 py-4",
        className
      )}
      {...props}
    />
  )
}

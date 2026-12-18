import { cn } from "@/lib/utils"

type TokenIconProps = {
  symbol: string
  color: string
  className?: string
}

/** Letter mark. Avoids remote images and Next.js domain config. */
export function TokenIcon({ symbol, color, className }: TokenIconProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white",
        className
      )}
      style={{ backgroundColor: color }}
    >
      {symbol.slice(0, 1)}
    </span>
  )
}

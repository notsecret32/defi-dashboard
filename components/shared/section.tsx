import { cn } from "@/lib/utils"

const spaces = {
  /** Custom vertical padding via className */
  none: "",
  /** Swap and compact app pages */
  sm: "py-8 md:py-12",
  /** Default landing / dashboard rhythm */
  md: "py-16 md:py-24",
  /** Tighter blocks (feature cards) */
  tight: "py-10 md:py-16",
} as const

type SectionProps = React.ComponentProps<"section"> & {
  space?: keyof typeof spaces
}

/** Vertical page rhythm. Put a `Container` inside for width + side padding. */
export function Section({
  space = "md",
  className,
  ...props
}: SectionProps) {
  return (
    <section className={cn(spaces[space], className)} {...props} />
  )
}

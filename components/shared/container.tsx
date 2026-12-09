import { cn } from "@/lib/utils"

const widths = {
  /** Swap form and other focused widgets (~636px in Figma) */
  narrow: "max-w-xl",
  /** Dashboard / landing content width */
  wide: "max-w-7xl",
} as const

type ContainerProps = React.ComponentProps<"div"> & {
  width?: keyof typeof widths
  /** Side padding. Turn off when the parent `Section` already has `px-6`. */
  padded?: boolean
}

/** Centers content. Use `padded` for app pages; landing often pads the `Section`. */
export function Container({
  width = "wide",
  padded = true,
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full",
        padded && "px-6",
        widths[width],
        className
      )}
      {...props}
    />
  )
}

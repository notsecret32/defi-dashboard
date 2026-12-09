import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const inputVariants = cva(
  "w-full min-w-0 border border-transparent text-foreground transition-[color,box-shadow,background-color] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
  {
    variants: {
      variant: {
        // Soft dark field — Components → Input / Select in Figma
        default: "rounded-2xl bg-secondary hover:bg-white/10",
        // Light surface used inside white token cards
        light:
          "rounded-2xl bg-background/5 text-background placeholder:text-background/30 hover:bg-background/10 focus-visible:ring-primary/40",
        // Large amount field inside You Get / You Send
        amount:
          "rounded-none border-0 bg-transparent p-0 text-right text-4xl font-semibold tracking-tight placeholder:text-background/30 focus-visible:ring-0",
      },
      size: {
        // Figma Select / field height ≈ 48px
        default: "h-12 px-4 text-sm",
        // Slippage custom chip
        sm: "h-10 px-3 text-sm",
        // Figma “Input / Light” ≈ 56px
        lg: "h-14 px-4 text-base",
        // Used with variant="amount"
        none: "h-auto",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Input({
  className,
  type,
  variant,
  size,
  ...props
}: Omit<React.ComponentProps<"input">, "size"> &
  VariantProps<typeof inputVariants>) {
  return (
    <input
      type={type}
      data-slot="input"
      data-variant={variant}
      data-size={size}
      className={cn(inputVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Input, inputVariants }

"use client"

import { Wallet } from "lucide-react"
import { cva, type VariantProps } from "class-variance-authority"

import { Button } from "@/components/ui/button"

const connectButtonVariants = cva(
  "h-12 min-w-42 px-6 text-sm font-medium tracking-wider uppercase",
  {
    variants: {
      variant: {
        default: "inline-flex",
        outline:
          "relative z-10 hidden border-white bg-white/5 text-foreground hover:bg-white/10 sm:inline-flex dark:border-white dark:bg-white/5 dark:text-foreground dark:hover:bg-white/10",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

type ConnectButtonProps = VariantProps<typeof connectButtonVariants>

export function ConnectButton({
  variant = "default",
}: Pick<ConnectButtonProps, "variant">) {
  return (
    <Button
      type="button"
      variant={variant === "outline" ? "outline" : "default"}
      size="lg"
      className={connectButtonVariants({ variant })}
      aria-label="Connect"
    >
      <Wallet className="size-5" aria-hidden />
      <span>Connect</span>
    </Button>
  )
}

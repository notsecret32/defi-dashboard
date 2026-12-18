"use client"

import { User, Wallet } from "lucide-react"
import { useRouter } from "next/navigation"
import { cva, type VariantProps } from "class-variance-authority"

import { Button } from "@/components/ui/button"
import { useOpenWallet } from "@/features/wallet/hooks/use-open-wallet"
import { cn } from "@/lib/utils"
import { useSession } from "@/providers/session-provider"

const connectButtonVariants = cva(
  "h-10 px-2.5 text-sm font-medium tracking-wider uppercase sm:h-12 sm:px-6",
  {
    variants: {
      variant: {
        default: "inline-flex",
        outline:
          "relative z-10 border-white bg-white/5 text-foreground hover:bg-white/10 dark:border-white dark:bg-white/5 dark:text-foreground dark:hover:bg-white/10",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

type ConnectButtonProps = VariantProps<typeof connectButtonVariants> & {
  /** Icon until `xl`, so the centered nav stays clear. */
  compact?: boolean
}

export function ConnectButton({
  variant = "default",
  compact = false,
}: Pick<ConnectButtonProps, "variant" | "compact">) {
  const router = useRouter()
  const openWallet = useOpenWallet()
  const { session } = useSession()

  const isWallet = session.kind === "wallet"
  const label = isWallet ? "Account" : "Connect"
  const Icon = isWallet ? User : Wallet

  const handleClick = () => {
    if (isWallet) router.push("/account")
    else openWallet()
  }

  return (
    <Button
      aria-label={label}
      className={cn(
        connectButtonVariants({ variant }),
        compact && "sm:h-11 sm:px-2.5 lg:px-3.5"
      )}
      variant={variant === "outline" ? "outline" : "default"}
      size="lg"
      icon={<Icon className="size-5" aria-hidden />}
      onClick={handleClick}
    >
      <span className={compact ? "hidden xl:inline" : undefined}>{label}</span>
    </Button>
  )
}

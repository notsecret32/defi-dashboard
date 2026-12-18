"use client"

import { User, Wallet } from "lucide-react"
import { useRouter } from "next/navigation"
import { useAppKit } from "@reown/appkit/react"
import { cva, type VariantProps } from "class-variance-authority"

import { Button } from "@/components/ui/button"
import { useSession } from "@/providers/session-provider"

const connectButtonVariants = cva(
  "h-12 px-6 text-sm font-medium tracking-wider uppercase",
  {
    variants: {
      variant: {
        default: "inline-flex",
        outline:
          "relative z-10 border-white bg-white/5 px-3 text-foreground hover:bg-white/10 sm:px-6 dark:border-white dark:bg-white/5 dark:text-foreground dark:hover:bg-white/10",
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
  const router = useRouter()
  const { open } = useAppKit()
  const { session } = useSession()

  const hasAccount = session.kind === "wallet" || session.kind === "demo"
  const label = hasAccount ? "Account" : "Connect"
  const Icon = hasAccount ? User : Wallet

  const handleClick = () => {
    if (hasAccount) {
      router.push("/account")
    } else {
      open({ view: "Connect", namespace: "eip155" })
    }
  }

  return (
    <Button
      aria-label={label}
      className={connectButtonVariants({ variant })}
      variant={variant === "outline" ? "outline" : "default"}
      size="lg"
      icon={<Icon className="size-5" aria-hidden />}
      onClick={handleClick}
    >
      {label}
    </Button>
  )
}

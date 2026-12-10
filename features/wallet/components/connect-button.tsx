"use client"

import { useConnection } from "wagmi"
import { User, Wallet } from "lucide-react"
import { useRouter } from "next/navigation"
import { useAppKit } from "@reown/appkit/react"
import { cva, type VariantProps } from "class-variance-authority"

import { Button } from "@/components/ui/button"

const connectButtonVariants = cva(
  "h-12 px-6 text-sm font-medium tracking-wider uppercase",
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
  const router = useRouter()
  const { open } = useAppKit()
  const { isConnected } = useConnection()

  const label = isConnected ? "Account" : "Connect"
  const Icon = isConnected ? User : Wallet

  const handleClick = () => {
    if (isConnected) {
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
      onClick={handleClick}
    >
      <Icon className="size-5" aria-hidden />
      <span>{label}</span>
    </Button>
  )
}

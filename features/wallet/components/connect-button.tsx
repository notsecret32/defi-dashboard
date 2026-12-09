"use client"

import { Loader2, Wallet } from "lucide-react"
import { useAppKit } from "@reown/appkit/react"
import { useConnection } from "wagmi"
import { cva, type VariantProps } from "class-variance-authority"

import { Button } from "@/components/ui/button"
import { formatAddress } from "@/lib/format"
import { useRouter } from "next/navigation"

const connectButtonVariants = cva(
  "h-12 min-w-42 rounded-2xl px-6 text-sm font-medium tracking-wider",
  {
    variants: {
      variant: {
        default: "inline-flex",
        outline:
          "relative z-10 hidden border-white bg-white/5 text-foreground hover:bg-white/10 sm:inline-flex dark:border-white dark:bg-white/5 dark:text-foreground dark:hover:bg-white/10",
      },
      ready: {
        true: "normal-case",
        false: "uppercase",
      },
    },
    defaultVariants: {
      variant: "default",
      ready: false,
    },
  }
)

type ConnectButtonProps = VariantProps<typeof connectButtonVariants>

export function ConnectButton({
  variant = "default",
}: Pick<ConnectButtonProps, "variant">) {
  const router = useRouter()
  const { open } = useAppKit()
  const { address, isConnected, status } = useConnection()

  const isSettling = status === "connecting" || status === "reconnecting"
  const isReady = Boolean(address) || (isConnected && !isSettling)
  const isPending = !isReady && isSettling

  const label = isReady
    ? address
      ? formatAddress(address)
      : "Account"
    : isPending
      ? "Connecting…"
      : "Connect"

  const handleClick = () => {
    if (isPending) return

    if (!isReady) {
      open({ view: "Connect" })
    } else {
      router.push("/account")
    }
  }

  return (
    <Button
      type="button"
      variant={variant === "outline" ? "outline" : "default"}
      size="lg"
      className={connectButtonVariants({ variant, ready: isReady })}
      onClick={handleClick}
      disabled={isPending}
      aria-busy={isSettling}
      aria-label={label}
    >
      {isPending ? (
        <Loader2 className="size-5 animate-spin" aria-hidden />
      ) : (
        <Wallet className="size-5" aria-hidden />
      )}
      <span className={isPending ? "sr-only" : "tabular-nums"}>{label}</span>
    </Button>
  )
}

export { connectButtonVariants }

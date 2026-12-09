"use client"

import { useRouter } from "next/navigation"
import { Loader, Wallet } from "lucide-react"
import { useAppKit, useAppKitAccount } from "@reown/appkit/react"

import { Button } from "@/components/ui/button"

export function ConnectButton() {
  const router = useRouter()
  const { open } = useAppKit()
  const { isConnected, status } = useAppKitAccount()

  const isLoading = status === "connecting" || status === "reconnecting"

  const handleConnect = () => {
    if (!isConnected) {
      open({ view: "Connect" })
    } else {
      router.push("/account")
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className="relative z-10 hidden h-12 rounded-2xl border-white bg-white/5 px-6 text-sm font-medium tracking-wider text-foreground uppercase hover:bg-white/10 sm:inline-flex dark:border-white dark:bg-white/5 dark:text-foreground dark:hover:bg-white/10"
      onClick={handleConnect}
      disabled={isLoading}
    >
      <Wallet className="size-5" />
      {isLoading && <Loader className="size-5 animate-spin" />}
      {status === "disconnected" && "Connect"}
      {isConnected && "Account"}
    </Button>
  )
}

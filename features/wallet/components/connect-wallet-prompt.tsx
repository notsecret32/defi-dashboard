"use client"

import { Wallet } from "lucide-react"

import { Centered } from "@/components/shared/centered"
import { Button } from "@/components/ui/button"
import { ConnectButton } from "@/features/wallet/components/connect-button"
import { useSession } from "@/providers/session-provider"

export function ConnectWalletPrompt() {
  const { enterDemo } = useSession()

  return (
    <Centered>
      <div className="flex size-16 items-center justify-center rounded-lg bg-white/5">
        <Wallet className="size-8 text-muted-foreground" aria-hidden />
      </div>
      <div className="flex max-w-md flex-col gap-3">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Wallet not connected
        </h1>
        <p className="text-base text-muted-foreground md:text-lg">
          Connect your wallet to use Swap, Staking, or Account — or open a demo
          wallet to browse balances without connecting.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button
          variant="secondary"
          size="lg"
          className="h-12 px-6 text-sm font-medium tracking-wider uppercase"
          onClick={() => enterDemo()}
        >
          Demo
        </Button>
        <ConnectButton />
      </div>
    </Centered>
  )
}

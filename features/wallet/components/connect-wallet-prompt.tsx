"use client"

import { Wallet } from "lucide-react"
import { base, sepolia } from "viem/chains"

import { Centered } from "@/components/shared/centered"
import { Button } from "@/components/ui/button"
import { ConnectButton } from "@/features/wallet/components/connect-button"
import { ModeGuide } from "@/features/wallet/components/mode-guide"
import { useSession } from "@/providers/session-provider"

export function ConnectWalletPrompt() {
  const { enterDemo } = useSession()

  return (
    <Centered>
      <div className="flex size-16 items-center justify-center rounded-lg bg-white/5">
        <Wallet className="size-8 text-muted-foreground" aria-hidden />
      </div>
      <div className="flex max-w-lg flex-col gap-3">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Choose how to continue
        </h1>
        <p className="text-base text-muted-foreground md:text-lg">
          Demo only browses a public wallet. Swaps need your wallet on mainnet.
          Staking needs your wallet on Sepolia.
        </p>
        <ModeGuide />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button
          variant="secondary"
          size="lg"
          className="h-12 px-6 text-sm font-medium tracking-wider uppercase"
          title="Read-only portfolio of a public wallet on Base"
          onClick={() => enterDemo(base.id)}
        >
          View demo
        </Button>
        <Button
          variant="secondary"
          size="lg"
          className="h-12 px-6 text-sm font-medium tracking-wider uppercase"
          title="Read-only look at Sepolia. Connecting a wallet is still required to mint or stake."
          onClick={() => enterDemo(sepolia.id)}
        >
          Preview Sepolia
        </Button>
        <ConnectButton />
      </div>
    </Centered>
  )
}

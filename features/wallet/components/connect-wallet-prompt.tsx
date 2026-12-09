"use client"

import { Wallet } from "lucide-react"

import { ConnectButton } from "@/features/wallet/components/connect-button"

export function ConnectWalletPrompt() {
  return (
    <section className="mx-auto flex min-h-[60svh] w-full max-w-7xl flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-white/5">
        <Wallet className="size-8 text-muted-foreground" aria-hidden />
      </div>
      <div className="flex max-w-md flex-col gap-3">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Wallet not connected
        </h1>
        <p className="text-base text-muted-foreground md:text-lg">
          Connect your wallet to open this page. Without a connected wallet you
          cannot use Swap, Staking, or Account.
        </p>
      </div>
      <ConnectButton />
    </section>
  )
}

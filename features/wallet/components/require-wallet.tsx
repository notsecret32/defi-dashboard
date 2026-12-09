"use client"

import { useSyncExternalStore, type ReactNode } from "react"
import { useConnection } from "wagmi"

import { Centered } from "@/components/shared/centered"
import { ConnectWalletPrompt } from "@/features/wallet/components/connect-wallet-prompt"

const emptySubscribe = () => () => {}

export function RequireWallet({ children }: { children: ReactNode }) {
  const { address, isConnected, status } = useConnection()
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  const isSettling = status === "connecting" || status === "reconnecting"
  const isReady = Boolean(address) || (isConnected && !isSettling)

  if (!mounted || isSettling) {
    return (
      <Centered aria-busy aria-label="Checking wallet connection">
        <div className="size-8 animate-pulse rounded-full bg-white/10" />
      </Centered>
    )
  }

  if (!isReady) {
    return <ConnectWalletPrompt />
  }

  return children
}

"use client"

import { useConnection } from "wagmi"

import { Loading } from "@/components/loading"
import { ConnectWalletPrompt } from "@/features/wallet/components/connect-wallet-prompt"

export function WalletRequired({ children }: { children: React.ReactNode }) {
  const { status, isConnected } = useConnection()

  // Cookie hydrate already restores the address while status is still
  // "reconnecting". Prefer children in that case — a Loading gate here only
  // flashes for a few ms until wagmi flips to "connected".
  if (isConnected) {
    return children
  }

  if (status === "connecting" || status === "reconnecting") {
    return (
      <Loading
        title="Connecting wallet"
        description="Restoring your session. This usually takes a second."
      />
    )
  }

  return <ConnectWalletPrompt />
}

"use client"

import { useAppKitAccount } from "@reown/appkit/react"

import { Loading } from "@/components/loading"
import { ConnectWalletPrompt } from "@/features/wallet/components/connect-wallet-prompt"

export function WalletRequired({ children }: { children: React.ReactNode }) {
  const { status, isConnected } = useAppKitAccount()

  if (status === "connecting" || status === "reconnecting") {
    return (
      <Loading
        title="Connecting wallet"
        description="Restoring your session. This usually takes a second."
      />
    )
  }

  if (!isConnected) {
    return <ConnectWalletPrompt />
  }

  return children
}

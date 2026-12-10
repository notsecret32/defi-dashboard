"use client"

import { useAppKitAccount } from "@reown/appkit/react"
import { ConnectWalletPrompt } from "./connect-wallet-prompt"

export function WalletRequired({ children }: { children: React.ReactNode }) {
  const { status, isConnected } = useAppKitAccount()

  if (status === "connecting" || status === "reconnecting") {
    return <div>Loading...</div>
  }

  if (!isConnected) {
    return <ConnectWalletPrompt />
  }

  return children
}

"use client"

import { Loading } from "@/components/loading"
import { ConnectWalletPrompt } from "@/features/wallet/components/connect-wallet-prompt"
import { useSession } from "@/providers/session-provider"

export function RequireSession({ children }: { children: React.ReactNode }) {
  const { session } = useSession()

  if (session.kind === "connecting" || session.kind === "reconnecting") {
    return (
      <Loading
        title="Connecting wallet"
        description="Restoring your session. This usually takes a second."
      />
    )
  }

  if (session.kind === "wallet" || session.kind === "demo") {
    return children
  }

  return <ConnectWalletPrompt />
}

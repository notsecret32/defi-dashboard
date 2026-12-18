import { RequireSession } from "@/features/wallet/components/require-session"
import { UnsupportedNetwork } from "@/features/wallet/components/unsupported-network"

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <RequireSession>
      <UnsupportedNetwork>{children}</UnsupportedNetwork>
    </RequireSession>
  )
}

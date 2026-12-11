import { RequireSession } from "@/features/wallet/components/require-session"

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <RequireSession>{children}</RequireSession>
}

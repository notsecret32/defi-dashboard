import { RequireWallet } from "@/features/wallet/components/require-wallet"

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <RequireWallet>{children}</RequireWallet>
}

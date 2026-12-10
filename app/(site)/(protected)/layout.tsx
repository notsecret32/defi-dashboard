import { WalletRequired } from "@/features/wallet/components/wallet-required"

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <WalletRequired>{children}</WalletRequired>
}

import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { SessionBanner } from "@/features/wallet/components/session-banner"

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-svh overflow-x-hidden bg-background">
      <div
        className="landing-glow pointer-events-none absolute inset-0"
        aria-hidden
      />
      <div
        className="landing-bg pointer-events-none absolute inset-0 opacity-25 mix-blend-screen"
        aria-hidden
      />
      <div className="relative flex min-h-svh flex-col">
        <Header />
        <SessionBanner />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </div>
  )
}

import { Header } from "@/components/header"

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto max-w-7xl">
      <Header />
      {children}
    </div>
  )
}

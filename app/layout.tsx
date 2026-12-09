import { Space_Grotesk, Unbounded } from "next/font/google"
import type { Metadata } from "next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { headers } from "next/headers"
import ContextProvider from "@/features/wallet/providers/context-provider"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
})

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
})

export const metadata: Metadata = {
  title: "DeFi Dashboard — Swap like a pro",
  description:
    "Non-custodial DeFi swaps, liquidity, staking, and farms. Anytime. Anywhere.",
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const headersList = await headers()
  const cookies = headersList.get("cookie")

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "dark font-sans antialiased",
        spaceGrotesk.variable,
        unbounded.variable
      )}
    >
      <body>
        <ThemeProvider defaultTheme="dark" forcedTheme="dark">
          <ContextProvider cookies={cookies}>{children}</ContextProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

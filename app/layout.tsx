import { Space_Grotesk, Unbounded } from "next/font/google"
import type { Metadata } from "next"

import "@/app/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { Providers } from "@/app/providers"
import { headers } from "next/headers"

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
  const cookies = (await headers()).get("cookie")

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
          <Providers cookies={cookies}>{children}</Providers>
        </ThemeProvider>
      </body>
    </html>
  )
}

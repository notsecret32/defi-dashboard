"use client"

import { config, networks, projectId, wagmiAdapter } from "@/config/wagmi"
import { parseDemoCookie } from "@/lib/demo-cookie"
import { ToastProvider } from "@/components/toast-provider"
import { SessionProvider } from "@/providers/session-provider"
import { createAppKit } from "@reown/appkit/react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { useState } from "react"
import { cookieToInitialState, WagmiProvider } from "wagmi"

type Props = {
  children: React.ReactNode
  cookies: string | null
}

if (!projectId) {
  throw new Error("Project ID is not defined")
}

const origin =
  typeof window === "undefined" ? "http://localhost:3000" : window.location.origin

createAppKit({
  adapters: [wagmiAdapter],
  projectId,
  networks,
  // Keep the wallet's current chain. Forcing Arbitrum makes Sepolia wallets
  // add a network during connect, which crashes some Firefox extensions.
  metadata: {
    name: "DeFi Dashboard",
    description: "Swap like a pro. Anytime. Anywhere",
    url: origin,
    icons: [`${origin}/favicon.ico`],
  },
  features: {
    analytics: false,
    email: false,
    socials: false,
  },
})

export function Providers({ children, cookies }: Props) {
  const [queryClient] = useState<QueryClient>(() => new QueryClient())
  const initialState = cookieToInitialState(config, cookies)
  const initialDemo = parseDemoCookie(cookies)

  return (
    <WagmiProvider config={config} initialState={initialState}>
      <QueryClientProvider client={queryClient}>
        <ToastProvider>
          <SessionProvider initialDemo={initialDemo}>
            {children}
          </SessionProvider>
        </ToastProvider>
      </QueryClientProvider>
    </WagmiProvider>
  )
}

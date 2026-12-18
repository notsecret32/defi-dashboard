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

createAppKit({
  adapters: [wagmiAdapter],
  projectId,
  networks,
  defaultNetwork: networks[0],
  metadata: {
    name: "DeFi Dashboard",
    description: "Swap like a pro. Anytime. Anywhere",
    url: "https://localhost:3000",
    icons: ["http://localhost:3000/favicon.ico"],
  },
})

export function Providers({ children, cookies }: Props) {
  const [queryClient] = useState<QueryClient>(() => new QueryClient())
  const initialState = cookieToInitialState(config, cookies)
  const initialDemo = parseDemoCookie(cookies)

  return (
    <WagmiProvider config={config} initialState={initialState}>
      <QueryClientProvider client={queryClient}>
        <SessionProvider initialDemo={initialDemo}>
          <ToastProvider>{children}</ToastProvider>
        </SessionProvider>
      </QueryClientProvider>
    </WagmiProvider>
  )
}

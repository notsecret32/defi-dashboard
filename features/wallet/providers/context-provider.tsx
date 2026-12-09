"use client"

import { wagmiAdapter, projectId } from "@/config/wagmi"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { createAppKit } from "@reown/appkit/react"
import { arbitrum, base, sepolia } from "@reown/appkit/networks"
import React, { useState, type ReactNode } from "react"
import { cookieToInitialState, WagmiProvider, type Config } from "wagmi"

if (!projectId) {
  throw new Error("Project ID is not defined")
}

const metadata = {
  name: "DeFi Dashboard",
  description:
    "Non-custodial DeFi swaps, liquidity, staking, and farms. Anytime. Anywhere.",
  url: "http://localhost:3000",
  icons: ["https://avatars.githubusercontent.com/u/179229932"],
}

createAppKit({
  adapters: [wagmiAdapter],
  projectId,
  networks: [arbitrum, base, sepolia],
  defaultNetwork: arbitrum,
  metadata,
  themeMode: "dark",
  // Don't force the Switch Network modal when the wallet is on
  // Ethereum/other chains outside the MVP list — Stage 2 owns that UX.
  allowUnsupportedChain: true,
  features: {
    analytics: false,
  },
})

function ContextProvider({
  children,
  cookies,
}: {
  children: ReactNode
  cookies: string | null
}) {
  const [queryClient] = useState(() => new QueryClient())
  const initialState = cookieToInitialState(
    wagmiAdapter.wagmiConfig as Config,
    cookies
  )

  return (
    <WagmiProvider
      config={wagmiAdapter.wagmiConfig as Config}
      initialState={initialState}
    >
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  )
}

export default ContextProvider

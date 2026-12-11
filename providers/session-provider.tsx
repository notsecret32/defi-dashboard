"use client"

import { isSupportedChainId } from "@/lib/web3"
import { AppSession, SessionCapabilities } from "@/types/session"
import { CHAIN_CONFIG, ChainConfig, SupportedChainId } from "@/types/web3"
import { useAppKitAccount, useAppKitNetwork } from "@reown/appkit/react"
import { createContext, useContext, useMemo, useState } from "react"
import { base } from "viem/chains"

type SessionContextValue = {
  session: AppSession
  chain: ChainConfig | null
  capabilities: SessionCapabilities
  cacheScope: string
  enterDemo: (chainId?: SupportedChainId) => void
  setDemoChain: (chainId: SupportedChainId) => void
  exitDemo: () => void
}

const DEMO_ADDRESS = "0x000000000000000000000000000000000000dEaD" as const

const SessionContext = createContext<SessionContextValue | null>(null)

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [demoEnabled, setDemoEnabled] = useState<boolean>(false)
  const [demoChainId, setDemoChainId] = useState<SupportedChainId>(base.id)

  const { chainId } = useAppKitNetwork()
  const { address, isConnected } = useAppKitAccount()

  const numericChainId = typeof chainId === "string" ? Number(chainId) : chainId

  const value = useMemo<SessionContextValue>(() => {
    let session: AppSession

    if (isConnected && address && address.startsWith("0x") && numericChainId) {
      const typedAddress = address as `0x${string}`

      if (!isSupportedChainId(numericChainId)) {
        session = {
          kind: "wallet",
          tier: "unsupported",
          address: typedAddress,
          chainId: numericChainId,
        }
      } else {
        const tier = CHAIN_CONFIG[numericChainId].tier
        session = {
          kind: "wallet",
          tier,
          address: typedAddress,
          chainId: numericChainId,
        }
      }
    } else if (demoEnabled) {
      session = {
        kind: "demo",
        address: DEMO_ADDRESS,
        chainId: demoChainId,
      }
    } else {
      session = { kind: "disconnected" }
    }

    const chain =
      session.kind === "demo" ||
      (session.kind === "wallet" && session.tier !== "unsupported")
        ? CHAIN_CONFIG[session.chainId]
        : null

    const capabilities: SessionCapabilities = {
      canReadData: session.kind !== "disconnected" && chain !== null,
      canSwap: chain !== null && chain.swapRouter !== null,
      isSimulated: session.kind === "demo",
      usesRealFunds: session.kind === "wallet" && session.tier === "mainnet",
      needsNetworkSwitch:
        session.kind === "wallet" && session.tier === "unsupported",
    }

    const cacheScope =
      session.kind === "disconnected"
        ? "disconnected"
        : `${session.kind}:${session.chainId}:${session.address.toLowerCase()}`

    return {
      session,
      chain,
      capabilities,
      cacheScope,
      enterDemo: (targetChain = base.id) => {
        setDemoChainId(targetChain)
        setDemoEnabled(true)
      },
      setDemoChain: (targetChain) => setDemoChainId(targetChain),
      exitDemo: () => setDemoEnabled(false),
    }
  }, [address, demoChainId, demoEnabled, isConnected, numericChainId])

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  )
}

export function useSession() {
  const context = useContext(SessionContext)

  if (!context) {
    throw new Error("useSession must be used within a SessionProvider")
  }

  return context
}

"use client"

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react"
import { base } from "viem/chains"
import { useConnection } from "wagmi"

import { AppSession, SessionCapabilities } from "@/types/session"
import { ChainConfig, SupportedChainId } from "@/types/web3"
import {
  resolveCacheScope,
  resolveCapabilities,
  resolveChain,
  resolveSession,
} from "@/lib/session"

type SessionContextValue = {
  session: AppSession
  chain: ChainConfig | null
  capabilities: SessionCapabilities
  cacheScope: string
  enterDemo: (chainId?: SupportedChainId) => void
  setDemoChain: (chainId: SupportedChainId) => void
  exitDemo: () => void
}

const SessionContext = createContext<SessionContextValue | null>(null)

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [isDemoMode, setIsDemoMode] = useState(false)
  const [demoChainId, setDemoChainId] = useState<SupportedChainId>(base.id)

  const { address, chainId, isConnected, status } = useConnection()

  const enterDemo = useCallback((targetChain: SupportedChainId = base.id) => {
    setDemoChainId(targetChain)
    setIsDemoMode(true)
  }, [])

  const setDemoChain = useCallback((targetChain: SupportedChainId) => {
    setDemoChainId(targetChain)
  }, [])

  const exitDemo = useCallback(() => {
    setIsDemoMode(false)
  }, [])

  const value = useMemo<SessionContextValue>(() => {
    const session = resolveSession({
      address,
      chainId,
      isConnected,
      status,
      isDemoMode,
      demoChainId,
    })
    const chain = resolveChain(session)
    const capabilities = resolveCapabilities(session, chain)
    const cacheScope = resolveCacheScope(session)

    return {
      session,
      chain,
      capabilities,
      cacheScope,
      enterDemo,
      setDemoChain,
      exitDemo,
    }
  }, [
    address,
    chainId,
    demoChainId,
    enterDemo,
    exitDemo,
    isConnected,
    isDemoMode,
    setDemoChain,
    status,
  ])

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

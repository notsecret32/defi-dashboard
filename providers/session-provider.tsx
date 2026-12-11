"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"
import { base } from "viem/chains"
import { useConnection } from "wagmi"

import {
  clearDemoCookie,
  DEFAULT_DEMO_COOKIE_STATE,
  DemoCookieState,
  writeDemoCookie,
} from "@/lib/demo-cookie"
import {
  resolveCacheScope,
  resolveCapabilities,
  resolveChain,
  resolveSession,
} from "@/lib/session"
import { AppSession, SessionCapabilities } from "@/types/session"
import { ChainConfig, SupportedChainId } from "@/types/web3"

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

type SessionProviderProps = {
  children: React.ReactNode
  initialDemo?: DemoCookieState
}

export function SessionProvider({
  children,
  initialDemo = DEFAULT_DEMO_COOKIE_STATE,
}: SessionProviderProps) {
  const [demo, setDemo] = useState(initialDemo)
  const { address, chainId, isConnected, status } = useConnection()

  // Wallet wins: drop demo intent when a real connection appears so disconnect
  // lands on "disconnected", not a revived demo session.
  if (isConnected && demo.isDemoMode) {
    setDemo({ ...demo, isDemoMode: false })
  }

  const { isDemoMode, demoChainId } = demo

  const enterDemo = useCallback((targetChain: SupportedChainId = base.id) => {
    setDemo({ isDemoMode: true, demoChainId: targetChain })
    writeDemoCookie(targetChain)
  }, [])

  const setDemoChain = useCallback(
    (targetChain: SupportedChainId) => {
      setDemo((prev) => ({ ...prev, demoChainId: targetChain }))
      if (isDemoMode) writeDemoCookie(targetChain)
    },
    [isDemoMode]
  )

  const exitDemo = useCallback(() => {
    setDemo((prev) => ({ ...prev, isDemoMode: false }))
    clearDemoCookie()
  }, [])

  // Cookie is an external store — clear it whenever a wallet is connected.
  useEffect(() => {
    if (isConnected) clearDemoCookie()
  }, [isConnected])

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

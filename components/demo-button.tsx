"use client"

import { useSession } from "@/providers/session-provider"
import { useEffect } from "react"

export function DemoButton() {
  const { session, chain, capabilities, cacheScope } = useSession()

  useEffect(() => {
    console.group("useSession()")
    console.log("session:", session)
    console.log("chain:", chain)
    console.log("capabilities:", capabilities)
    console.log("cacheScope:", cacheScope)
    console.groupEnd()
  }, [cacheScope, capabilities, chain, session])

  return <div>Demo</div>
}

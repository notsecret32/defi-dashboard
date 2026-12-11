"use client"

import { Button } from "@/components/ui/button"
import { useSession } from "@/providers/session-provider"

export function DemoButton() {
  const { session, capabilities, enterDemo, exitDemo } = useSession()

  const loading =
    session.kind === "wallet" ||
    session.kind === "connecting" ||
    session.kind === "reconnecting"

  const isDemo = capabilities.isDemo

  return (
    <Button
      variant="outline"
      size="sm"
      className="relative z-10"
      loading={loading}
      onClick={isDemo ? exitDemo : () => enterDemo()}
    >
      {isDemo ? "Exit demo" : "Demo"}
    </Button>
  )
}

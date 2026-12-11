"use client"

import { Button } from "@/components/ui/button"
import { useSession } from "@/providers/session-provider"

export function DemoButton() {
  const { session, capabilities, enterDemo, exitDemo } = useSession()

  if (session.kind === "wallet") {
    return null
  }

  if (session.kind === "connecting" || session.kind === "reconnecting") {
    return null
  }

  if (capabilities.isDemo) {
    return (
      <Button
        variant="outline"
        size="sm"
        className="relative z-10"
        onClick={exitDemo}
      >
        Exit demo
      </Button>
    )
  }

  return (
    <Button
      variant="outline"
      size="sm"
      className="relative z-10"
      onClick={() => enterDemo()}
    >
      Demo
    </Button>
  )
}

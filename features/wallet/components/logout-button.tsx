"use client"

import { LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import { useDisconnect } from "@reown/appkit/react"

import { Button } from "@/components/ui/button"
import { useSession } from "@/providers/session-provider"

export function LogoutButton() {
  const router = useRouter()
  const { session, exitDemo } = useSession()
  const { disconnect } = useDisconnect()
  const isDemo = session.kind === "demo"
  const isWallet = session.kind === "wallet"

  const handleLogout = async () => {
    if (isDemo) exitDemo()
    if (isWallet) await disconnect()
    router.replace("/")
  }

  return (
    <Button
      type="button"
      variant="secondary"
      size="lg"
      className="h-12 w-full tracking-wider uppercase"
      icon={<LogOut className="size-4" aria-hidden />}
      onClick={handleLogout}
      disabled={!isDemo && !isWallet}
    >
      {isDemo ? "Exit demo" : "Logout"}
    </Button>
  )
}

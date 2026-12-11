"use client"

import { useConnection } from "wagmi"
import { LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import { useDisconnect } from "@reown/appkit/react"

import { Button } from "@/components/ui/button"

export function LogoutButton() {
  const router = useRouter()
  const { isConnected } = useConnection()
  const { disconnect } = useDisconnect()

  const handleLogout = async () => {
    await disconnect()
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
      disabled={!isConnected}
    >
      Logout
    </Button>
  )
}

"use client"

import { LogOut } from "lucide-react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { useAppKitAccount, useDisconnect } from "@reown/appkit/react"

export function LogoutButton() {
  const router = useRouter()
  const { isConnected } = useAppKitAccount()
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
      onClick={handleLogout}
      disabled={!isConnected}
    >
      <LogOut className="size-4" aria-hidden />
      Logout
    </Button>
  )
}

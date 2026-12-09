"use client"

import { LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import { useDisconnect } from "wagmi"

import { Button } from "@/components/ui/button"

export function LogoutButton() {
  const router = useRouter()
  const { disconnect, isPending } = useDisconnect()

  const handleLogout = () => {
    disconnect()
    router.push("/")
  }

  return (
    <Button
      type="button"
      variant="secondary"
      size="lg"
      className="h-12 w-full rounded-lg uppercase tracking-wider"
      onClick={handleLogout}
      disabled={isPending}
      aria-busy={isPending}
    >
      <LogOut className="size-4" aria-hidden />
      Logout
    </Button>
  )
}

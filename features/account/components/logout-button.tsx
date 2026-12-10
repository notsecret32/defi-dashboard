"use client"

import { LogOut } from "lucide-react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"

export function LogoutButton() {
  const router = useRouter()

  const handleLogout = () => {
    router.push("/")
  }

  return (
    <Button
      type="button"
      variant="secondary"
      size="lg"
      className="h-12 w-full tracking-wider uppercase"
      onClick={handleLogout}
    >
      <LogOut className="size-4" aria-hidden />
      Logout
    </Button>
  )
}

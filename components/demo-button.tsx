"use client"

import { Sparkles, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useSession } from "@/providers/session-provider"

export function DemoButton() {
  const { session, capabilities, enterDemo, exitDemo } = useSession()

  const isDemo = capabilities.isDemo
  const isWallet = session.kind === "wallet"
  const isLoading =
    session.kind === "connecting" || session.kind === "reconnecting"

  return (
    <Button
      variant={isDemo ? "outline" : "secondary"}
      size="lg"
      loading={isLoading}
      disabled={isWallet}
      icon={
        isDemo ? (
          <X className="size-4" aria-hidden />
        ) : (
          <Sparkles className="size-4" aria-hidden />
        )
      }
      aria-label={isDemo ? "Exit demo mode" : "Enter demo mode"}
      aria-pressed={isDemo}
      className={cn(
        "relative z-10 h-10 px-2.5 text-sm font-medium tracking-wider uppercase sm:h-12 sm:px-5",
        isDemo
          ? "border-primary/50 bg-accent text-accent-foreground hover:bg-accent/80 dark:border-primary/50 dark:bg-accent dark:text-accent-foreground dark:hover:bg-accent/80"
          : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground dark:bg-white/5 dark:hover:bg-white/10"
      )}
      onClick={isDemo ? exitDemo : () => enterDemo()}
    >
      <span className="hidden sm:inline">{isDemo ? "Exit" : "Demo"}</span>
    </Button>
  )
}

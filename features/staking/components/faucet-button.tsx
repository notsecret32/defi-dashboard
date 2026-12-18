"use client"

import { Droplets } from "lucide-react"
import { sepolia } from "viem/chains"

import { Button } from "@/components/ui/button"
import { useStakeActions } from "@/features/staking/hooks/use-stake-actions"
import { useSession } from "@/providers/session-provider"

export function FaucetButton() {
  const { session, capabilities } = useSession()
  const { mint, pending, deployment } = useStakeActions()

  const chainId =
    session.kind === "wallet" || session.kind === "demo"
      ? session.chainId
      : undefined

  if (chainId !== sepolia.id || !deployment) return null

  return (
    <Button
      type="button"
      variant="secondary"
      size="lg"
      className="h-10 px-2.5 text-xs font-medium tracking-wider uppercase sm:h-12 sm:px-4 sm:text-sm"
      icon={<Droplets className="size-4" aria-hidden />}
      loading={pending}
      disabled={!capabilities.canSwap}
      onClick={() => mint()}
    >
      Mint
    </Button>
  )
}

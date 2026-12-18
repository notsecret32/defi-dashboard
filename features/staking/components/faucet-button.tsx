"use client"

import { Droplets } from "lucide-react"
import { sepolia } from "viem/chains"

import { Button } from "@/components/ui/button"
import { useToast } from "@/components/toast-provider"
import { getStaking } from "@/contracts/addresses"
import { useStakeActions } from "@/features/staking/hooks/use-stake-actions"
import { useSession } from "@/providers/session-provider"

/** Visible only on Sepolia. Demo mode cannot sign, so the button stays disabled. */
export function FaucetButton() {
  const { session, chain, capabilities } = useSession()
  const { push } = useToast()
  const chainId =
    session.kind === "wallet" || session.kind === "demo"
      ? session.chainId
      : undefined
  const deployment = getStaking(chainId)
  const actions = useStakeActions(deployment, chain)

  if (chainId !== sepolia.id) return null

  const mint = () => {
    if (!deployment) {
      push({
        title: "Test token is not deployed",
        description:
          "Deploy contracts/solidity/DashboardStaking.sol and paste the addresses into contracts/addresses.ts.",
        tone: "error",
      })
      return
    }
    void actions.mint()
  }

  return (
    <Button
      type="button"
      variant="secondary"
      size="lg"
      className="h-12 px-3 text-xs font-medium tracking-wider uppercase sm:px-4 sm:text-sm"
      icon={<Droplets className="size-4" aria-hidden />}
      loading={actions.isPending && actions.action === "mint"}
      disabled={!capabilities.canSwap}
      onClick={mint}
    >
      Mint
    </Button>
  )
}

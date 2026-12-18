"use client"

import { useSwitchChain } from "wagmi"
import { arbitrum } from "viem/chains"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useSession } from "@/providers/session-provider"
import { SUPPORTED_CHAINS, SupportedChainId } from "@/types/web3"

export function NetworkSwitcher() {
  const { session, capabilities, setDemoChain } = useSession()
  const { mutate, isPending } = useSwitchChain()

  if (session.kind !== "wallet" && session.kind !== "demo") return null

  if (capabilities.needsNetworkSwitch) {
    return (
      <Button
        type="button"
        size="lg"
        loading={isPending}
        className="h-10 px-2.5 text-xs font-medium tracking-wider uppercase sm:h-12 sm:px-4 sm:text-sm"
        onClick={() => mutate({ chainId: arbitrum.id })}
      >
        Switch network
      </Button>
    )
  }

  const chainId = session.chainId

  const changeChain = (value: string) => {
    const next = Number(value) as SupportedChainId
    if (next === chainId) return

    if (session.kind === "demo") {
      setDemoChain(next)
      return
    }

    mutate({ chainId: next })
  }

  return (
    <Select value={String(chainId)} onValueChange={changeChain}>
      <SelectTrigger
        aria-label="Switch network"
        className="h-10 max-w-24 border-white/10 bg-white/5 px-2 sm:h-12 sm:max-w-none sm:px-3"
        disabled={isPending}
      >
        <SelectValue placeholder="Network" />
      </SelectTrigger>
      <SelectContent>
        {SUPPORTED_CHAINS.map((chain) => (
          <SelectItem key={chain.id} value={String(chain.id)}>
            {chain.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

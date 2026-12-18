"use client"

import { arbitrum, base, sepolia } from "viem/chains"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useSelectChain } from "@/features/wallet/hooks/use-select-chain"
import { isSupportedChainId } from "@/lib/web3"
import { cn } from "@/lib/utils"
import { useSession } from "@/providers/session-provider"
import { CHAIN_CONFIG, SupportedChainId } from "@/types/web3"

const MAINNET = [arbitrum, base]
const TESTNET = [sepolia]

export function NetworkSwitcher() {
  const { session, capabilities } = useSession()
  const { selectChain, isPending } = useSelectChain()

  if (session.kind !== "wallet" && session.kind !== "demo") return null

  if (capabilities.needsNetworkSwitch) {
    return (
      <Button
        type="button"
        size="lg"
        loading={isPending}
        className="h-10 px-2.5 text-xs font-medium tracking-wider uppercase sm:h-11 sm:px-3 sm:text-sm"
        onClick={() => selectChain(arbitrum.id)}
      >
        <span className="sm:hidden">Switch</span>
        <span className="hidden sm:inline">Switch network</span>
      </Button>
    )
  }

  const chainId = session.chainId
  if (!isSupportedChainId(chainId)) return null

  const chain = CHAIN_CONFIG[chainId]
  const mode = capabilities.isDemo
    ? "Demo"
    : chain.tier === "testnet"
      ? "Testnet"
      : "Mainnet"

  return (
    <Select
      value={String(chainId)}
      onValueChange={(value) => selectChain(Number(value) as SupportedChainId)}
    >
      <SelectTrigger
        aria-label={`Network, ${mode}, ${chain.name}`}
        title={`${mode} · ${chain.name}. Mainnet swaps use real funds. Sepolia is for mint and staking.`}
        className="h-10 w-[7.25rem] border-white/10 bg-white/5 px-2.5 sm:h-11 sm:w-32"
        disabled={isPending}
      >
        <span
          aria-hidden
          className={cn(
            "size-1.5 shrink-0 rounded-full",
            capabilities.isDemo
              ? "bg-primary"
              : chain.tier === "testnet"
                ? "bg-chart-2"
                : "bg-chart-3"
          )}
        />
        <SelectValue placeholder="Network" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Mainnet · real funds</SelectLabel>
          {MAINNET.map((item) => (
            <SelectItem key={item.id} value={String(item.id)}>
              {item.name}
            </SelectItem>
          ))}
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>Testnet · play tokens</SelectLabel>
          {TESTNET.map((item) => (
            <SelectItem key={item.id} value={String(item.id)}>
              {item.name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

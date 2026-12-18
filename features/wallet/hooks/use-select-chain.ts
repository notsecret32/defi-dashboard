"use client"

import { useSwitchChain } from "wagmi"
import { getConnections } from "wagmi/actions"
import { numberToHex } from "viem"
import { arbitrum, base, sepolia } from "viem/chains"

import { useToast } from "@/components/toast-provider"
import { config } from "@/config/wagmi"
import { getTxErrorMessage } from "@/lib/tx-error"
import { useSession } from "@/providers/session-provider"
import { SupportedChainId } from "@/types/web3"

const ADD_CHAIN: Record<
  SupportedChainId,
  {
    chainName: string
    nativeCurrency: { name: string; symbol: string; decimals: number }
    rpcUrls: string[]
    blockExplorerUrls: string[]
  }
> = {
  [arbitrum.id]: {
    chainName: "Arbitrum One",
    nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
    rpcUrls: ["https://arbitrum-one-rpc.publicnode.com"],
    blockExplorerUrls: ["https://arbiscan.io"],
  },
  [base.id]: {
    chainName: "Base",
    nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
    rpcUrls: ["https://base-rpc.publicnode.com"],
    blockExplorerUrls: ["https://basescan.org"],
  },
  [sepolia.id]: {
    chainName: "Sepolia",
    nativeCurrency: { name: "Sepolia Ether", symbol: "ETH", decimals: 18 },
    rpcUrls: ["https://ethereum-sepolia-rpc.publicnode.com"],
    blockExplorerUrls: ["https://sepolia.etherscan.io"],
  },
}

type RequestProvider = {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>
}

function isRequestProvider(value: unknown): value is RequestProvider {
  return (
    typeof value === "object" &&
    value !== null &&
    "request" in value &&
    typeof value.request === "function"
  )
}

/** Ask the wallet to add the chain, then switch. Used when switch alone crashes. */
async function addAndSwitch(chainId: SupportedChainId) {
  const connector = getConnections(config)[0]?.connector
  const provider = await connector?.getProvider()
  if (!isRequestProvider(provider)) {
    throw new Error("Connect a browser wallet before switching networks.")
  }

  const parameter = ADD_CHAIN[chainId]
  await provider.request({
    method: "wallet_addEthereumChain",
    params: [{ chainId: numberToHex(chainId), ...parameter }],
  })
  await provider.request({
    method: "wallet_switchEthereumChain",
    params: [{ chainId: numberToHex(chainId) }],
  })
}

export function useSelectChain() {
  const { session, setDemoChain } = useSession()
  const { push } = useToast()
  const { mutate, isPending } = useSwitchChain()

  const selectChain = (chainId: SupportedChainId) => {
    if (session.kind === "demo") {
      if (session.chainId === chainId) return
      setDemoChain(chainId)
      return
    }

    if (session.kind === "wallet" && session.chainId === chainId) return

    mutate(
      { chainId, addEthereumChainParameter: ADD_CHAIN[chainId] },
      {
        onError: (error) => {
          void addAndSwitch(chainId).catch((addError) => {
            push({
              title: "Could not switch network",
              description: getTxErrorMessage(addError ?? error),
              tone: "error",
            })
          })
        },
      }
    )
  }

  return { selectChain, isPending }
}

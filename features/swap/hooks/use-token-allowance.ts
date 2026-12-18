"use client"

import { useReadContract } from "wagmi"

import { erc20Abi } from "@/contracts/abi/erc20"

type UseTokenAllowanceInput = {
  token?: `0x${string}` | null
  owner?: `0x${string}`
  spender?: `0x${string}` | null
  chainId?: number
}

/** Native tokens do not need an allowance. `token === null` means native. */
export function useTokenAllowance({
  token,
  owner,
  spender,
  chainId,
}: UseTokenAllowanceInput) {
  const enabled = Boolean(token && owner && spender && chainId)

  const query = useReadContract({
    address: token ?? undefined,
    abi: erc20Abi,
    functionName: "allowance",
    args: owner && spender ? [owner, spender] : undefined,
    chainId,
    query: { enabled },
  })

  return {
    allowance: query.data ?? 0n,
    isPending: enabled && query.isPending,
    isNative: token === null,
  }
}

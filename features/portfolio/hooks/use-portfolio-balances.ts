"use client"

import { useBalance, useReadContracts } from "wagmi"

import { erc20Abi } from "@/contracts/abi/erc20"
import { getStaking } from "@/contracts/addresses"
import { AppToken, getTokens } from "@/contracts/tokens"
import { useActiveAddress } from "@/features/wallet/hooks/use-active-address"

export type TokenBalance = {
  token: AppToken
  balance: bigint
}

export function usePortfolioBalances() {
  const account = useActiveAddress()
  const tokens = tokensForChain(account?.chainId)
  const erc20 = tokens.filter((token) => token.address)

  const native = useBalance({
    address: account?.address,
    chainId: account?.chainId,
    query: { enabled: account !== null },
  })

  const contracts = useReadContracts({
    contracts: erc20.map((token) => ({
      address: token.address!,
      abi: erc20Abi,
      functionName: "balanceOf" as const,
      args: [account?.address ?? "0x0000000000000000000000000000000000000000"],
      chainId: account?.chainId,
    })),
    query: { enabled: account !== null && erc20.length > 0 },
  })

  const balances: TokenBalance[] = []
  let erc20Index = 0

  for (const token of tokens) {
    if (!token.address) {
      balances.push({ token, balance: native.data?.value ?? 0n })
      continue
    }

    const row = contracts.data?.[erc20Index]
    erc20Index += 1
    balances.push({
      token,
      balance: row?.status === "success" ? row.result : 0n,
    })
  }

  return {
    account,
    balances,
    isPending: account !== null && (native.isPending || contracts.isPending),
    isError: native.isError || contracts.isError,
  }
}

function tokensForChain(chainId: number | undefined): AppToken[] {
  const tokens = [...getTokens(chainId)]
  const staking = getStaking(chainId)
  if (!staking) return tokens

  tokens.push({
    symbol: "DTT",
    name: "Dashboard Test Token",
    decimals: 18,
    address: staking.token,
    color: "#ffd029",
  })
  return tokens
}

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
  const staking = getStaking(account?.chainId)
  const tokens = [
    ...getTokens(account?.chainId),
    ...(staking
      ? [
          {
            symbol: "DTT",
            name: "Dashboard Test Token",
            decimals: 18,
            address: staking.token,
            color: "#ffd029",
          } satisfies AppToken,
        ]
      : []),
  ]
  const erc20 = tokens.filter((token) => token.address !== null)

  const native = useBalance({
    address: account?.address,
    chainId: account?.chainId,
    query: { enabled: account !== null },
  })

  const contracts = useReadContracts({
    contracts: erc20.map((token) => ({
      address: token.address as `0x${string}`,
      abi: erc20Abi,
      functionName: "balanceOf" as const,
      args: [account?.address ?? "0x0000000000000000000000000000000000000000"],
      chainId: account?.chainId,
    })),
    query: { enabled: account !== null && erc20.length > 0 },
  })

  const balances: TokenBalance[] = tokens.map((token) => {
    if (token.address === null) {
      return { token, balance: native.data?.value ?? 0n }
    }

    const index = erc20.findIndex((item) => item.symbol === token.symbol)
    const row = contracts.data?.[index]
    const balance = row?.status === "success" ? row.result : 0n
    return { token, balance }
  })

  return {
    account,
    balances,
    isPending: account !== null && (native.isPending || contracts.isPending),
    isError: native.isError || contracts.isError,
  }
}

"use client"

import { useState } from "react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { StakeDetails } from "@/features/account/components/stake-details"

type TokenOption = {
  symbol: string
  name: string
  iconSrc?: string
  iconBg: string
  balance: string
}

const TOKENS: TokenOption[] = [
  {
    symbol: "TON",
    name: "Toncoin",
    iconSrc: "/landing/ton-coin.webp",
    iconBg: "#0098ea",
    balance: "2800",
  },
  {
    symbol: "USDT",
    name: "Tether",
    iconBg: "#26a17b",
    balance: "25563",
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    iconBg: "#627eea",
    balance: "12.4",
  },
]

function findToken(symbol: string) {
  return TOKENS.find((token) => token.symbol === symbol) ?? TOKENS[0]
}

function TokenIcon({ token }: { token: TokenOption }) {
  if (token.iconSrc) {
    return (
      <Image
        src={token.iconSrc}
        alt=""
        width={32}
        height={32}
        className="size-8 rounded-full"
      />
    )
  }

  return (
    <span
      aria-hidden
      className="flex size-8 items-center justify-center rounded-full text-xs font-bold text-white"
      style={{ backgroundColor: token.iconBg }}
    >
      {token.symbol.slice(0, 1)}
    </span>
  )
}

export function StakeForm() {
  const [token, setToken] = useState(TOKENS[0])
  const [amount, setAmount] = useState("")

  const hasAmount = amount.trim() !== "" && Number(amount) > 0

  const detailRows = [
    { label: "Momentary APY", value: "4.00%" },
    { label: "Total staked", value: `32,199,763 ${token.symbol}` },
    { label: "Stakers", value: "51,000" },
    {
      label: "Exchange rate",
      value: `1 ts${token.symbol} ≈ 1.0261 ${token.symbol}`,
      valueClassName: "text-right tabular-nums text-chart-3",
    },
    { label: "Pool address", value: "EQCk...uqR" },
    { label: "Exchange fee", value: `0 ${token.symbol}` },
  ]

  return (
    <FieldGroup className="gap-4">
      <div className="flex flex-col gap-4 rounded-2xl bg-foreground px-4 py-4 text-background">
        <div className="flex items-center justify-between gap-3">
          <Select
            value={token.symbol}
            onValueChange={(symbol) => setToken(findToken(symbol))}
          >
            <SelectTrigger
              variant="ghost"
              size="token"
              aria-label="Select stake token"
              className="font-semibold tracking-wide"
            >
              <SelectValue placeholder="Token" />
            </SelectTrigger>
            <SelectContent>
              {TOKENS.map((option) => (
                <SelectItem key={option.symbol} value={option.symbol}>
                  <TokenIcon token={option} />
                  <span>{option.symbol}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <span className="rounded-full bg-background/5 px-3 py-2 text-sm text-background/70">
            Balance: {token.balance} {token.symbol}
          </span>
        </div>

        <Input
          variant="amount"
          size="none"
          type="text"
          inputMode="decimal"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          placeholder="0.00"
          aria-label="Stake amount"
          className="py-4 text-center text-background placeholder:text-background/30"
        />

        <div className="flex items-center justify-between gap-3 text-sm text-background/50">
          <span>Est. yearly reward</span>
          <span className="tabular-nums">4.00% APY</span>
        </div>
      </div>

      <Button
        type="button"
        size="lg"
        disabled={!hasAmount}
        className="h-16 w-full rounded-4xl text-base font-semibold tracking-wider uppercase"
      >
        {hasAmount ? "Stake" : "Enter an amount"}
      </Button>

      <StakeDetails rows={detailRows} />
    </FieldGroup>
  )
}

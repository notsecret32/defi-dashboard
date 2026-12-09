"use client"

import { useState } from "react"
import { ArrowDownUp } from "lucide-react"

import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import {
  TokenInput,
  type TokenOption,
} from "@/features/swap/components/token-input"
import { Slippage } from "@/features/swap/components/slippage"
import { SwapDetails } from "@/features/swap/components/swap-details"

const TOKENS: TokenOption[] = [
  {
    symbol: "TON",
    name: "Toncoin",
    iconSrc: "/landing/ton-coin.webp",
    iconBg: "#0098ea",
    balance: "10260",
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

export function SwapForm() {
  const [getToken, setGetToken] = useState(TOKENS[0])
  const [sendToken, setSendToken] = useState(TOKENS[1])
  const [getAmount, setGetAmount] = useState("1.00")
  const [sendAmount, setSendAmount] = useState("5.75")
  const [slippage, setSlippage] = useState("0.1")

  const flipTokens = () => {
    setGetToken(sendToken)
    setSendToken(getToken)
    setGetAmount(sendAmount)
    setSendAmount(getAmount)
  }

  const changeGetToken = (symbol: string) => {
    if (symbol === sendToken.symbol) {
      setSendToken(getToken)
    }
    setGetToken(findToken(symbol))
  }

  const changeSendToken = (symbol: string) => {
    if (symbol === getToken.symbol) {
      setGetToken(sendToken)
    }
    setSendToken(findToken(symbol))
  }

  const detailRows = [
    {
      label: "Price",
      value: `1 ${sendToken.symbol} = 0.453186 ${getToken.symbol}`,
    },
    {
      label: "Slippage Tolerance",
      value: `${slippage || "0"}%`,
    },
    {
      label: "Minimum received",
      value: `0 ${sendToken.symbol}`,
    },
    {
      label: "Price Impact",
      value: "0%",
      valueClassName: "text-right tabular-nums text-chart-3",
    },
    {
      label: "Blockchain Fee",
      value: `0.08–0.3 ${getToken.symbol}`,
    },
    {
      label: "Exchange fee",
      value: `0 ${getToken.symbol}`,
    },
  ]

  return (
    <FieldGroup className="gap-4">
      <div className="relative flex flex-col">
        <TokenInput
          label="You Get"
          token={getToken}
          tokens={TOKENS}
          amount={getAmount}
          usdValue="$0.00"
          onAmountChange={setGetAmount}
          onTokenChange={changeGetToken}
        />

        <div className="relative z-10 -my-5 flex justify-center">
          <Button
            type="button"
            variant="secondary"
            size="icon-lg"
            onClick={flipTokens}
            className="size-12 rounded-full border-0 bg-card bg-clip-border text-foreground shadow-none ring-4 ring-background hover:bg-card hover:brightness-125"
            aria-label="Flip tokens"
          >
            <ArrowDownUp className="size-5" aria-hidden />
          </Button>
        </div>

        <TokenInput
          label="You Send"
          token={sendToken}
          tokens={TOKENS}
          amount={sendAmount}
          usdValue="$0.00"
          onAmountChange={setSendAmount}
          onTokenChange={changeSendToken}
        />
      </div>

      <Slippage value={slippage} onChange={setSlippage} />

      <Button
        type="button"
        size="lg"
        className="h-16 w-full rounded-4xl text-base font-semibold tracking-wider uppercase"
      >
        Swap
      </Button>

      <SwapDetails rows={detailRows} />
    </FieldGroup>
  )
}

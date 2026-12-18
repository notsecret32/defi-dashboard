"use client"

import { useState } from "react"
import { formatUnits } from "viem"
import { ArrowDownUp } from "lucide-react"

import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { AppToken, getTokens } from "@/contracts/tokens"
import { usePortfolioBalances } from "@/features/portfolio/hooks/use-portfolio-balances"
import { useTokenPrices } from "@/features/portfolio/hooks/use-token-prices"
import { SwapButton } from "@/features/swap/components/swap-button"
import { Slippage } from "@/features/swap/components/slippage"
import { SwapDetails } from "@/features/swap/components/swap-details"
import {
  TokenInput,
  type TokenOption,
} from "@/features/swap/components/token-input"
import { useSwapQuote } from "@/features/swap/hooks/use-swap-quote"
import { useActiveAddress } from "@/features/wallet/hooks/use-active-address"
import { formatTokenAmount, formatUSD, parseTokenAmount } from "@/lib/format"
import { useSession } from "@/providers/session-provider"

export function SwapForm() {
  const account = useActiveAddress()
  return <SwapFields key={account?.chainId ?? "disconnected"} />
}

function SwapFields() {
  const { chain, capabilities } = useSession()
  const account = useActiveAddress()
  const tokens = getTokens(account?.chainId).filter(
    (token) => token.symbol !== "DTT"
  )
  const { balances } = usePortfolioBalances()
  const { priceOf } = useTokenPrices(account?.chainId, tokens)

  const [sendSymbol, setSendSymbol] = useState<string>(
    tokens[1]?.symbol ?? "ETH"
  )
  const [receiveSymbol, setReceiveSymbol] = useState<string>(
    tokens[0]?.symbol ?? "ETH"
  )
  const [sendAmount, setSendAmount] = useState("")
  const [slippage, setSlippage] = useState("0.5")

  const send = tokens.find((token) => token.symbol === sendSymbol) ?? tokens[0]
  const receive =
    tokens.find((token) => token.symbol === receiveSymbol) ?? tokens[0]

  const quote = useSwapQuote({
    chainId: account?.chainId,
    from: send,
    to: receive,
    amount: sendAmount,
    address: account?.address,
    slippagePercent: slippage,
  })

  if (!send || !receive) {
    return (
      <p className="text-sm text-muted-foreground">
        No tokens on this network.
      </p>
    )
  }

  const parsed = parseTokenAmount(sendAmount, send.decimals)
  const receiveAmount = quote.data
    ? formatTokenAmount(quote.data.toAmount, receive.decimals)
    : ""
  const options = tokens.map((token) => toOption(token, balances))

  let impact = "—"
  if (quote.data && quote.data.fromAmountUsd > 0) {
    const pct =
      ((quote.data.fromAmountUsd - quote.data.toAmountUsd) /
        quote.data.fromAmountUsd) *
      100
    impact = `${pct.toFixed(2)}%`
  }

  let route = "—"
  if (quote.isFetching) route = "Searching…"
  else if (quote.isError) route = "No route"
  else if (quote.data) route = "LI.FI"

  return (
    <FieldGroup className="gap-4">
      <div className="relative flex flex-col">
        <TokenInput
          label="You Get"
          token={optionBySymbol(options, receive.symbol)}
          tokens={options}
          amount={receiveAmount}
          usdValue={quote.data ? formatUSD(quote.data.toAmountUsd) : "$0.00"}
          readOnly
          onAmountChange={() => undefined}
          onTokenChange={(symbol) => {
            if (symbol === send.symbol) setSendSymbol(receive.symbol)
            setReceiveSymbol(symbol)
          }}
        />

        <div className="relative z-10 -my-5 flex justify-center">
          <Button
            type="button"
            variant="secondary"
            size="icon-lg"
            onClick={() => {
              setSendSymbol(receive.symbol)
              setReceiveSymbol(send.symbol)
              setSendAmount("")
            }}
            className="size-12 rounded-full border-0 bg-card bg-clip-border text-foreground shadow-none ring-4 ring-background hover:bg-card hover:brightness-125"
            aria-label="Flip tokens"
            icon={<ArrowDownUp className="size-5" aria-hidden />}
          />
        </div>

        <TokenInput
          label="You Send"
          token={optionBySymbol(options, send.symbol)}
          tokens={options}
          amount={sendAmount}
          usdValue={usdLabel(sendAmount, priceOf(send))}
          onAmountChange={setSendAmount}
          onTokenChange={(symbol) => {
            if (symbol === receive.symbol) setReceiveSymbol(send.symbol)
            setSendSymbol(symbol)
          }}
        />
      </div>

      <Slippage value={slippage} onChange={setSlippage} />

      {quote.isError ? (
        <p className="text-sm text-chart-4">
          {quote.error instanceof Error
            ? quote.error.message
            : "Could not load a quote."}
        </p>
      ) : null}

      <SwapButton
        owner={account?.address}
        from={send}
        amount={parsed}
        quote={quote.data}
        isQuoteLoading={quote.isFetching || quote.isDebouncing}
        canSign={capabilities.canSwap}
        isDemo={capabilities.isDemo}
        chainId={chain?.id}
      />

      <SwapDetails
        rows={[
          {
            label: "Price",
            value:
              quote.data && parsed && parsed > 0n
                ? `1 ${send.symbol} = ${rate(quote.data.toAmount, receive.decimals, parsed, send.decimals)} ${receive.symbol}`
                : "—",
          },
          { label: "Slippage Tolerance", value: `${slippage || "0"}%` },
          {
            label: "Minimum received",
            value: quote.data
              ? `${formatTokenAmount(quote.data.toAmountMin, receive.decimals)} ${receive.symbol}`
              : "—",
          },
          {
            label: "Price Impact",
            value: impact,
            valueClassName: "text-right tabular-nums text-chart-3",
          },
          { label: "Route", value: route },
        ]}
      />
    </FieldGroup>
  )
}

function toOption(
  token: AppToken,
  balances: { token: AppToken; balance: bigint }[]
): TokenOption {
  const row = balances.find((item) => item.token.symbol === token.symbol)
  return {
    symbol: token.symbol,
    name: token.name,
    iconBg: token.color,
    balance: row ? formatTokenAmount(row.balance, token.decimals) : "0",
  }
}

function optionBySymbol(options: TokenOption[], symbol: string) {
  return options.find((option) => option.symbol === symbol) ?? options[0]
}

function usdLabel(amount: string, price: number | null) {
  const numeric = Number(amount)
  if (!amount || !Number.isFinite(numeric) || price == null) return "$0.00"
  return formatUSD(numeric * price)
}

function rate(
  toAmount: bigint,
  toDecimals: number,
  fromAmount: bigint,
  fromDecimals: number
) {
  const from = Number(formatUnits(fromAmount, fromDecimals))
  if (from === 0) return "0"
  const to = Number(formatUnits(toAmount, toDecimals))
  return (to / from).toLocaleString("en-US", { maximumFractionDigits: 6 })
}

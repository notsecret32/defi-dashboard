"use client"

import { useState } from "react"
import { formatUnits } from "viem"
import { ArrowDownUp } from "lucide-react"

import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { getTokens } from "@/contracts/tokens"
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
import { formatTokenAmount, formatUSD } from "@/lib/format"
import { parseTokenAmount, priceImpactPercent } from "@/lib/math"
import { useSession } from "@/providers/session-provider"

export function SwapForm() {
  const { chain, capabilities } = useSession()
  const account = useActiveAddress()
  const tokens = getTokens(account?.chainId)
  const { balances } = usePortfolioBalances()
  const { priceOf } = useTokenPrices(account?.chainId, tokens.slice())

  const [sendSymbol, setSendSymbol] = useState("USDC")
  const [receiveSymbol, setReceiveSymbol] = useState("ETH")
  const [sendAmount, setSendAmount] = useState("")
  const [slippage, setSlippage] = useState("0.5")
  const [seenChainId, setSeenChainId] = useState(account?.chainId)

  if (seenChainId !== account?.chainId) {
    const list = getTokens(account?.chainId)
    setSeenChainId(account?.chainId)
    setSendSymbol(
      list.find((token) => token.symbol === "USDC")?.symbol ??
        list[0]?.symbol ??
        "ETH"
    )
    setReceiveSymbol(
      list.find((token) => token.symbol === "ETH")?.symbol ??
        list[1]?.symbol ??
        "ETH"
    )
    setSendAmount("")
  }

  const send = tokens.find((token) => token.symbol === sendSymbol) ?? tokens[0]
  const receive =
    tokens.find((token) => token.symbol === receiveSymbol) ??
    tokens[1] ??
    tokens[0]

  const quote = useSwapQuote({
    chainId: account?.chainId,
    from: send,
    to: receive,
    amount: sendAmount,
    address: account?.address,
    slippagePercent: slippage,
  })

  const parsed = send ? parseTokenAmount(sendAmount, send.decimals) : null
  const receiveAmount =
    quote.data && receive
      ? formatTokenAmount(quote.data.toAmount, receive.decimals)
      : ""

  const options: TokenOption[] = tokens.map((token) => {
    const balance = balances.find((row) => row.token.symbol === token.symbol)
    return {
      symbol: token.symbol,
      name: token.name,
      iconBg: token.color,
      balance: balance
        ? formatTokenAmount(balance.balance, token.decimals)
        : "0",
    }
  })

  const toOption = (symbol: string): TokenOption =>
    options.find((option) => option.symbol === symbol) ?? options[0]

  const flipTokens = () => {
    setSendSymbol(receiveSymbol)
    setReceiveSymbol(sendSymbol)
    setSendAmount("")
  }

  const sendUsd = usdValue(sendAmount, send ? priceOf(send) : null)
  const receiveUsd = quote.data ? formatUSD(quote.data.toAmountUsd) : "$0.00"
  const impact = quote.data
    ? priceImpactPercent(quote.data.fromAmountUsd, quote.data.toAmountUsd)
    : null

  const detailRows = [
    {
      label: "Price",
      value:
        quote.data && send && receive && parsed && parsed > 0n
          ? `1 ${send.symbol} = ${rate(quote.data.toAmount, receive.decimals, parsed, send.decimals)} ${receive.symbol}`
          : "—",
    },
    { label: "Slippage Tolerance", value: `${slippage || "0"}%` },
    {
      label: "Minimum received",
      value:
        quote.data && receive
          ? `${formatTokenAmount(quote.data.toAmountMin, receive.decimals)} ${receive.symbol}`
          : "—",
    },
    {
      label: "Price Impact",
      value: impact == null ? "—" : `${impact.toFixed(2)}%`,
      valueClassName:
        impact != null && impact > 1
          ? "text-right tabular-nums text-chart-4"
          : "text-right tabular-nums text-chart-3",
    },
    {
      label: "Route",
      value: quote.isFetching
        ? "Searching…"
        : quote.isError
          ? "No route"
          : quote.data
            ? "LI.FI"
            : "—",
    },
  ]

  if (!send || !receive || options.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No tokens on this network.
      </p>
    )
  }

  return (
    <FieldGroup className="gap-4">
      <div className="relative flex flex-col">
        <TokenInput
          label="You Get"
          token={toOption(receive.symbol)}
          tokens={options}
          amount={receiveAmount}
          usdValue={receiveUsd}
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
            onClick={flipTokens}
            className="size-12 rounded-full border-0 bg-card bg-clip-border text-foreground shadow-none ring-4 ring-background hover:bg-card hover:brightness-125"
            aria-label="Flip tokens"
            icon={<ArrowDownUp className="size-5" aria-hidden />}
          />
        </div>

        <TokenInput
          label="You Send"
          token={toOption(send.symbol)}
          tokens={options}
          amount={sendAmount}
          usdValue={sendUsd}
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
        chain={chain}
        owner={account?.address}
        from={send}
        amount={parsed}
        quote={quote.data}
        isQuoteLoading={quote.isFetching || quote.isDebouncing}
        canSign={capabilities.canSwap}
        isDemo={capabilities.isDemo}
      />

      <SwapDetails rows={detailRows} />
    </FieldGroup>
  )
}

function usdValue(amount: string, price: number | null) {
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
  const to = Number(formatUnits(toAmount, toDecimals))
  const from = Number(formatUnits(fromAmount, fromDecimals))
  if (from === 0) return "0"
  return (to / from).toLocaleString("en-US", { maximumFractionDigits: 6 })
}

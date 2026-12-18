"use client"

import { useState } from "react"
import { formatUnits } from "viem"
import { base } from "viem/chains"
import { ArrowDownUp } from "lucide-react"

import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { Panel } from "@/components/shared/panel"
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
import { useOpenWallet } from "@/features/wallet/hooks/use-open-wallet"
import { useSelectChain } from "@/features/wallet/hooks/use-select-chain"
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

  const sendBalance =
    balances.find((item) => item.token.symbol === send.symbol)?.balance ?? 0n
  const insufficient = parsed != null && parsed > sendBalance
  const sameToken = send.symbol === receive.symbol

  return (
    <FieldGroup className="gap-4">
      <SwapNotice />

      <div className="relative flex flex-col">
        <TokenInput
          label="You send"
          token={optionBySymbol(options, send.symbol)}
          tokens={options}
          amount={sendAmount}
          usdValue={usdLabel(sendAmount, priceOf(send))}
          onMax={() => setSendAmount(formatUnits(sendBalance, send.decimals))}
          onAmountChange={setSendAmount}
          onTokenChange={(symbol) => {
            if (symbol === receive.symbol) setReceiveSymbol(send.symbol)
            setSendSymbol(symbol)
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
          label="You get"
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
      </div>

      <Slippage value={slippage} onChange={setSlippage} />

      {insufficient ? (
        <p className="text-sm text-chart-4">
          Amount is higher than your {send.symbol} balance.
        </p>
      ) : null}

      {quote.isError ? (
        <p className="text-sm text-chart-4">
          {quote.error instanceof Error
            ? quote.error.message
            : "Could not load a quote."}
          {chain?.tier === "testnet"
            ? " Sepolia usually has no swap liquidity. Use Arbitrum or Base."
            : ""}
        </p>
      ) : null}

      <SwapButton
        owner={account?.address}
        from={send}
        amount={parsed}
        balance={sendBalance}
        quote={quote.data}
        isQuoteLoading={quote.isFetching || quote.isDebouncing}
        sameToken={sameToken}
        canSign={capabilities.canSwap}
        isDemo={capabilities.isDemo}
        chainId={chain?.id}
        isTestnet={chain?.tier === "testnet"}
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

function SwapNotice() {
  const { capabilities, chain } = useSession()
  const openWallet = useOpenWallet()
  const { selectChain, isPending } = useSelectChain()

  if (capabilities.isDemo) {
    return (
      <Panel className="flex flex-col gap-3">
        <p className="text-sm text-muted-foreground">
          Demo can preview a quote, but it cannot sign. Connect your wallet on
          Arbitrum or Base to swap real funds.
        </p>
        <Button type="button" size="sm" onClick={openWallet}>
          Connect wallet
        </Button>
      </Panel>
    )
  }

  if (chain?.tier === "testnet") {
    return (
      <Panel className="flex flex-col gap-3">
        <p className="text-sm text-muted-foreground">
          You are on Sepolia testnet. Swap routes usually do not exist here.
          Switch to Base or Arbitrum for a real swap, or mint and stake DTT on
          the staking page.
        </p>
        <Button
          type="button"
          size="sm"
          loading={isPending}
          onClick={() => selectChain(base.id)}
        >
          Switch to Base
        </Button>
      </Panel>
    )
  }

  if (capabilities.usesRealFunds) {
    return (
      <p className="text-sm text-muted-foreground">
        Mainnet swap. You will sign an approval if needed, then the swap. Tokens
        leave this wallet.
      </p>
    )
  }

  return null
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

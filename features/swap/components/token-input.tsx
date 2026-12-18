"use client"

import Image from "next/image"

import { Input } from "@/components/ui/input"
import { Field, FieldContent, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export type TokenOption = {
  symbol: string
  name: string
  iconSrc?: string
  iconBg: string
  balance: string
}

type TokenInputProps = {
  label: string
  token: TokenOption
  tokens: TokenOption[]
  amount: string
  usdValue: string
  readOnly?: boolean
  onMax?: () => void
  onAmountChange: (value: string) => void
  onTokenChange: (symbol: string) => void
}

function TokenIcon({
  token,
  size = 32,
}: {
  token: TokenOption
  size?: number
}) {
  if (token.iconSrc) {
    return (
      <Image
        src={token.iconSrc}
        alt=""
        width={size}
        height={size}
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

export function TokenInput({
  label,
  token,
  tokens,
  amount,
  usdValue,
  readOnly = false,
  onMax,
  onAmountChange,
  onTokenChange,
}: TokenInputProps) {
  return (
    <Field className="gap-3 rounded-lg bg-foreground px-4 py-4 text-background">
      <FieldLabel className="text-sm font-semibold text-background/50">
        {label}
      </FieldLabel>

      <FieldContent className="gap-3">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <Select value={token.symbol} onValueChange={onTokenChange}>
            <SelectTrigger
              variant="ghost"
              size="token"
              aria-label={`Select ${label.toLowerCase()} token`}
              className="font-semibold tracking-wide"
            >
              <SelectValue placeholder="Token" />
            </SelectTrigger>
            <SelectContent>
              {tokens.map((option) => (
                <SelectItem key={option.symbol} value={option.symbol}>
                  <TokenIcon token={option} />
                  <span>{option.symbol}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Input
            variant="amount"
            size="none"
            type="text"
            inputMode="decimal"
            value={amount}
            readOnly={readOnly}
            onChange={(event) => {
              const next = event.target.value.replace(/[^\d.]/g, "")
              onAmountChange(next)
            }}
            placeholder="0.00"
            aria-label={`${label} amount`}
            className="min-w-0 text-2xl text-background sm:text-4xl"
          />
        </div>

        <div className="flex min-w-0 items-center justify-between gap-3 text-sm text-background/50">
          <span className="flex min-w-0 items-center gap-2">
            <span className="truncate">
              Balance: {token.balance} {token.symbol}
            </span>
            {onMax ? (
              <button
                type="button"
                className="shrink-0 font-semibold tracking-wide text-background uppercase hover:text-background/80"
                onClick={onMax}
              >
                Max
              </button>
            ) : null}
          </span>
          <span>≈ {usdValue}</span>
        </div>
      </FieldContent>
    </Field>
  )
}

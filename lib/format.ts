import { formatUnits, parseUnits } from "viem"

/** Shorten a wallet address for UI: `0xd8dA…6045`. */
export function formatAddress(
  address: string,
  leading = 6,
  trailing = 4
): string {
  if (address.length <= leading + trailing) return address
  return `${address.slice(0, leading)}…${address.slice(-trailing)}`
}

export function formatUSD(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return "—"

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: value >= 1000 ? 0 : 2,
  }).format(value)
}

export function formatTokenAmount(
  value: bigint,
  decimals: number,
  maxDigits = 4
): string {
  const formatted = formatUnits(value, decimals)
  const [whole, fraction = ""] = formatted.split(".")
  const trimmed = fraction.slice(0, maxDigits).replace(/0+$/, "")
  const withCommas = Number(whole).toLocaleString("en-US")
  return trimmed ? `${withCommas}.${trimmed}` : withCommas
}

export function formatPercent(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return "—"
  const digits = Math.abs(value) >= 10 ? 1 : 2
  return `${value.toFixed(digits)}%`
}

export function parseTokenAmount(
  value: string,
  decimals: number
): bigint | null {
  const trimmed = value.trim()
  if (!/^\d+(\.\d+)?$/.test(trimmed)) return null

  try {
    return parseUnits(trimmed, decimals)
  } catch {
    return null
  }
}

export function tokenUsd(
  balance: bigint,
  decimals: number,
  price: number | null
): number | null {
  if (price == null) return null
  return Number(formatUnits(balance, decimals)) * price
}

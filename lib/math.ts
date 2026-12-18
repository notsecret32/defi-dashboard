import { parseUnits } from "viem"

/** User-typed amount → wei. Returns null for empty or invalid input. */
export function parseTokenAmount(
  value: string,
  decimals: number
): bigint | null {
  const trimmed = value.trim()
  if (!/^\d+(\.\d+)?$/.test(trimmed)) return null

  const [whole, fraction = ""] = trimmed.split(".")
  if (fraction.length > decimals) return null

  try {
    return parseUnits(`${whole}.${fraction}`, decimals)
  } catch {
    return null
  }
}

export function percentOf(part: number, total: number): number {
  if (!Number.isFinite(part) || !Number.isFinite(total) || total <= 0) return 0
  return (part / total) * 100
}

/** Price impact in percent. Positive means the user receives less USD than they send. */
export function priceImpactPercent(
  fromUsd: number,
  toUsd: number
): number | null {
  if (!Number.isFinite(fromUsd) || !Number.isFinite(toUsd) || fromUsd <= 0) {
    return null
  }
  return ((fromUsd - toUsd) / fromUsd) * 100
}

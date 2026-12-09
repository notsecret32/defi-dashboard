import type { Address } from "viem"

/** Shorten a wallet address for UI: `0xd8dA…6045`. */
export function formatAddress(
  address: Address | string,
  leading = 6,
  trailing = 4
): string {
  if (address.length <= leading + trailing) return address
  return `${address.slice(0, leading)}…${address.slice(-trailing)}`
}

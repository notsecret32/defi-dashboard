import { BaseError } from "viem"

/** Short wallet/RPC errors for toasts. Never surface a raw stack trace. */
export function getTxErrorMessage(error: unknown): string {
  if (error instanceof BaseError) {
    const message = error.shortMessage.toLowerCase()

    if (
      message.includes("user rejected") ||
      message.includes("user denied") ||
      message.includes("rejected the request")
    ) {
      return "You cancelled the request in your wallet."
    }

    if (message.includes("insufficient funds")) {
      return "Not enough gas or token balance for this transaction."
    }

    return error.shortMessage
  }

  const message =
    error instanceof Error && error.message
      ? error.message
      : "Something went wrong. Try again."

  if (message.toLowerCase().includes("origin")) {
    return "The wallet extension crashed while adding the network. Approve the network in the wallet, or add Sepolia manually (chain ID 11155111) and try again."
  }

  return message
}

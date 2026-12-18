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

  if (error instanceof Error && error.message) return error.message
  return "Something went wrong. Try again."
}

const NATIVE = "ETH"

export type QuoteRequest = {
  chainId: number
  fromToken: `0x${string}` | null
  toToken: `0x${string}` | null
  fromAmount: bigint
  fromAddress: `0x${string}`
  /** Fraction, not percent. 0.005 means 0.5%. */
  slippage: number
}

export type SwapQuote = {
  toAmount: bigint
  toAmountMin: bigint
  approvalAddress: `0x${string}` | null
  fromAmountUsd: number
  toAmountUsd: number
  transactionRequest: {
    to: `0x${string}`
    data: `0x${string}`
    value: bigint
  }
}

type QuoteResponse = {
  message?: string
  estimate?: {
    toAmount?: string
    toAmountMin?: string
    approvalAddress?: string
    fromAmountUSD?: string
    toAmountUSD?: string
  }
  transactionRequest?: {
    to?: string
    data?: string
    value?: string
  }
}

function tokenParam(address: `0x${string}` | null) {
  return address ?? NATIVE
}

function isAddress(value: string | undefined): value is `0x${string}` {
  return typeof value === "string" && /^0x[a-fA-F0-9]{40}$/.test(value)
}

export async function fetchSwapQuote(
  request: QuoteRequest
): Promise<SwapQuote> {
  const params = new URLSearchParams({
    fromChain: String(request.chainId),
    toChain: String(request.chainId),
    fromToken: tokenParam(request.fromToken),
    toToken: tokenParam(request.toToken),
    fromAmount: request.fromAmount.toString(),
    fromAddress: request.fromAddress,
    slippage: String(request.slippage),
  })

  const response = await fetch(`https://li.quest/v1/quote?${params}`)
  const body = (await response.json()) as QuoteResponse

  if (!response.ok) {
    throw new Error(body.message || `No route found (${response.status})`)
  }

  const tx = body.transactionRequest
  const estimate = body.estimate
  if (!tx?.to || !tx.data || !estimate?.toAmount || !estimate.toAmountMin) {
    throw new Error("LI.FI returned an incomplete quote")
  }

  return {
    toAmount: BigInt(estimate.toAmount),
    toAmountMin: BigInt(estimate.toAmountMin),
    approvalAddress: isAddress(estimate.approvalAddress)
      ? estimate.approvalAddress
      : null,
    fromAmountUsd: Number(estimate.fromAmountUSD ?? 0),
    toAmountUsd: Number(estimate.toAmountUSD ?? 0),
    transactionRequest: {
      to: tx.to as `0x${string}`,
      data: tx.data as `0x${string}`,
      value: BigInt(tx.value ?? "0"),
    },
  }
}

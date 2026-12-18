"use client"

import { useState } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { Hash } from "viem"
import { usePublicClient } from "wagmi"

import { useToast } from "@/components/toast-provider"
import { getTxErrorMessage } from "@/lib/tx-error"
import { useSession } from "@/providers/session-provider"

/** Sign, wait for the receipt, toast each step, then refresh reads. */
export function useTrackedTx() {
  const { chain } = useSession()
  const publicClient = usePublicClient({ chainId: chain?.id })
  const { push } = useToast()
  const queryClient = useQueryClient()
  const [pending, setPending] = useState(false)

  const send = async (description: string, write: () => Promise<Hash>) => {
    if (!chain || !publicClient) return

    setPending(true)
    push({ title: "Waiting for signature", description })

    try {
      const hash = await write()
      const href = `${chain.explorerBaseUrl}/tx/${hash}`
      push({ title: "Transaction in the network", href })
      await publicClient.waitForTransactionReceipt({ hash })
      push({ title: "Transaction confirmed", href, tone: "success" })
      await queryClient.invalidateQueries()
    } catch (error) {
      push({
        title: "Transaction failed",
        description: getTxErrorMessage(error),
        tone: "error",
      })
    } finally {
      setPending(false)
    }
  }

  return { send, pending }
}

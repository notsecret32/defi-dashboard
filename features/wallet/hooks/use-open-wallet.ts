"use client"

import { useAppKit } from "@reown/appkit/react"

export function useOpenWallet() {
  const { open } = useAppKit()

  return () => {
    void open({ view: "Connect", namespace: "eip155" })
  }
}

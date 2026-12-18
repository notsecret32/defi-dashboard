"use client"

import { Droplets } from "lucide-react"

import { ExplorerLink } from "@/components/shared/explorer-link"
import { Panel } from "@/components/shared/panel"
import { Button } from "@/components/ui/button"
import { useSession } from "@/providers/session-provider"

type MintPanelProps = {
  pending: boolean
  onMint: () => void
}

export function MintPanel({ pending, onMint }: MintPanelProps) {
  const { chain } = useSession()
  const faucetUrl = chain?.faucetUrl

  return (
    <Panel className="flex flex-col gap-3 border-primary/30 bg-accent/40">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
          <Droplets className="size-5" aria-hidden />
        </div>
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-semibold text-foreground">
            Get test tokens
          </h2>
          <p className="text-sm text-muted-foreground">
            Mint sends 1,000 DTT to your wallet. They only exist on Sepolia and
            have no market value. The mint itself is free, but the transaction
            needs a little Sepolia ETH for gas.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          size="lg"
          loading={pending}
          icon={<Droplets className="size-4" aria-hidden />}
          onClick={onMint}
        >
          Mint 1,000 DTT
        </Button>
        {faucetUrl ? (
          <ExplorerLink href={faucetUrl}>Get Sepolia ETH</ExplorerLink>
        ) : null}
      </div>
    </Panel>
  )
}

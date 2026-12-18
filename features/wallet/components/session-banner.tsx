"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { DEMO_LABEL } from "@/constants/web3"
import { useOpenWallet } from "@/features/wallet/hooks/use-open-wallet"
import { useSession } from "@/providers/session-provider"
import { formatAddress } from "@/lib/format"

export function SessionBanner() {
  const { session, chain, exitDemo } = useSession()
  const openWallet = useOpenWallet()
  const pathname = usePathname()

  if (session.kind === "disconnected") return null
  if (session.kind === "connecting" || session.kind === "reconnecting") {
    return null
  }

  if (session.kind === "demo") {
    return (
      <Banner>
        <p>
          <strong className="font-semibold text-foreground">
            Demo · read-only.
          </strong>{" "}
          Viewing {DEMO_LABEL} ({formatAddress(session.address)}) on{" "}
          {chain?.name ?? "a supported network"}. Swap and staking need your own
          wallet.
        </p>
        <div className="flex shrink-0 items-center gap-3">
          <Link href="/account" className={linkClass}>
            Portfolio
          </Link>
          <button type="button" className={linkClass} onClick={openWallet}>
            Connect wallet
          </button>
          <button type="button" className={linkClass} onClick={exitDemo}>
            Exit demo
          </button>
        </div>
      </Banner>
    )
  }

  if (session.tier === "unsupported") {
    return (
      <Banner>
        <p>
          <strong className="font-semibold text-foreground">
            Unsupported network.
          </strong>{" "}
          Switch to Arbitrum, Base, or Sepolia. Mainnet is for swaps. Sepolia is
          the testnet for mint and staking.
        </p>
      </Banner>
    )
  }

  if (session.tier === "testnet") {
    return (
      <Banner>
        <p>
          <strong className="font-semibold text-foreground">
            Testnet · {chain?.name}.
          </strong>{" "}
          Tokens here are not real money. Mint DTT on Staking, then stake. Swaps
          belong on Arbitrum or Base.
        </p>
        {pathname === "/staking" ? null : (
          <Link href="/staking" className={linkClass}>
            Open staking
          </Link>
        )}
      </Banner>
    )
  }

  return (
    <Banner>
      <p>
        <strong className="font-semibold text-foreground">
          Mainnet · {chain?.name}.
        </strong>{" "}
        Swaps spend real funds. To try staking without real money, switch to
        Sepolia.
      </p>
    </Banner>
  )
}

function Banner({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-b border-primary/20 bg-accent text-accent-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-6 py-2.5 text-sm">
        {children}
      </div>
    </div>
  )
}

const linkClass =
  "font-semibold tracking-wide uppercase underline-offset-4 hover:underline"

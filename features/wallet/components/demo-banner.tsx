"use client"

import { formatAddress } from "@/lib/format"
import { useSession } from "@/providers/session-provider"

export function DemoBanner() {
  const { capabilities, session, chain, exitDemo } = useSession()

  if (!capabilities.isDemo || session.kind !== "demo") return null

  return (
    <div className="border-b border-primary/20 bg-accent text-accent-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-6 py-2 text-sm">
        <p>
          Demo mode · viewing {formatAddress(session.address)} on{" "}
          {chain?.name ?? "a supported network"}. Reads are live. Signing is
          disabled.
        </p>
        <button
          type="button"
          className="font-semibold tracking-wide uppercase hover:underline"
          onClick={exitDemo}
        >
          Exit
        </button>
      </div>
    </div>
  )
}

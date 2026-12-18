"use client"

import { useState } from "react"
import { sepolia } from "viem/chains"
import { formatUnits } from "viem"

import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { StakeDetails } from "@/features/account/components/stake-details"
import { useStakeActions } from "@/features/staking/hooks/use-stake-actions"
import { useStakingInfo } from "@/features/staking/hooks/use-staking-info"
import { TokenIcon } from "@/components/shared/token-icon"
import { formatAddress, formatPercent, formatTokenAmount } from "@/lib/format"
import { parseTokenAmount } from "@/lib/math"
import { useSession } from "@/providers/session-provider"

const DECIMALS = 18

export function StakeForm() {
  const { chain, capabilities } = useSession()
  const info = useStakingInfo()
  const actions = useStakeActions(info.deployment, chain)
  const [amount, setAmount] = useState("")
  const parsed = parseTokenAmount(amount, DECIMALS)
  const apy = Number(info.apyBps) / 100
  const needsApproval = parsed != null && parsed > 0n && info.allowance < parsed

  if (chain?.id !== sepolia.id) {
    return (
      <p className="text-sm text-muted-foreground">
        Staking runs on Sepolia so you can try it without real funds. Switch
        network to Sepolia to stake the test token.
      </p>
    )
  }

  if (info.isMissing || !info.deployment) {
    return (
      <p className="text-sm text-muted-foreground">
        The test pool is not deployed yet. Deploy{" "}
        <code>contracts/solidity/DashboardStaking.sol</code> to Sepolia, then
        set the token and pool addresses in <code>contracts/addresses.ts</code>.
      </p>
    )
  }

  const yearly =
    parsed == null
      ? "—"
      : `${formatTokenAmount((parsed * info.apyBps) / 10_000n, DECIMALS)} DTT`

  return (
    <FieldGroup className="gap-4">
      <div className="flex flex-col gap-4 rounded-lg bg-foreground px-4 py-4 text-background">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-semibold">
            <TokenIcon
              symbol="DTT"
              color="#ffd029"
              className="text-background"
            />
            DTT
          </div>
          <span className="rounded-full bg-background/5 px-3 py-2 text-sm text-background/70">
            Balance: {formatTokenAmount(info.walletBalance, DECIMALS)} DTT
          </span>
        </div>

        <Input
          variant="amount"
          size="none"
          type="text"
          inputMode="decimal"
          value={amount}
          onChange={(event) =>
            setAmount(event.target.value.replace(/[^\d.]/g, ""))
          }
          placeholder="0.00"
          aria-label="Stake amount"
          className="py-4 text-center text-background placeholder:text-background/30"
        />

        <div className="flex items-center justify-between gap-3 text-sm text-background/50">
          <button
            type="button"
            className="font-semibold tracking-wide uppercase hover:text-background"
            onClick={() => setAmount(formatUnits(info.walletBalance, DECIMALS))}
          >
            Max
          </button>
          <span className="tabular-nums">Est. yearly reward {yearly}</span>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <Button
          type="button"
          size="lg"
          disabled={!capabilities.canSwap || parsed == null || parsed === 0n}
          loading={
            actions.isPending &&
            (actions.action === "approve" || actions.action === "stake")
          }
          className="h-16 text-base font-semibold tracking-wider uppercase"
          onClick={() => {
            if (!parsed) return
            if (needsApproval) void actions.approve(parsed)
            else void actions.stake(parsed)
          }}
        >
          {capabilities.isDemo
            ? "Connect to stake"
            : needsApproval
              ? "1. Approve"
              : "Stake"}
        </Button>
        <Button
          type="button"
          size="lg"
          variant="secondary"
          disabled={
            !capabilities.canSwap ||
            parsed == null ||
            parsed === 0n ||
            parsed > info.staked
          }
          loading={actions.isPending && actions.action === "unstake"}
          className="h-16 text-base font-semibold tracking-wider uppercase"
          onClick={() => {
            if (parsed) void actions.unstake(parsed)
          }}
        >
          Unstake
        </Button>
      </div>

      <Button
        type="button"
        size="lg"
        variant="outline"
        disabled={!capabilities.canSwap || info.reward === 0n}
        loading={actions.isPending && actions.action === "claim"}
        className="h-14 text-sm font-semibold tracking-wider uppercase"
        onClick={() => void actions.claim()}
      >
        Claim rewards · {formatTokenAmount(info.reward, DECIMALS)} DTT
      </Button>

      <StakeDetails
        rows={[
          { label: "Momentary APY", value: formatPercent(apy) },
          {
            label: "Your stake",
            value: `${formatTokenAmount(info.staked, DECIMALS)} DTT`,
          },
          {
            label: "Pending reward",
            value: `${formatTokenAmount(info.reward, DECIMALS)} DTT`,
          },
          {
            label: "Pool address",
            value: formatAddress(info.deployment.pool),
          },
        ]}
      />
    </FieldGroup>
  )
}

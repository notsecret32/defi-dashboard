"use client"

import { useState } from "react"
import { sepolia } from "viem/chains"
import { formatUnits } from "viem"

import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Panel } from "@/components/shared/panel"
import { StakeDetails } from "@/features/account/components/stake-details"
import { MintPanel } from "@/features/staking/components/mint-panel"
import { useStakeActions } from "@/features/staking/hooks/use-stake-actions"
import { useStakingInfo } from "@/features/staking/hooks/use-staking-info"
import { TokenIcon } from "@/components/shared/token-icon"
import { useOpenWallet } from "@/features/wallet/hooks/use-open-wallet"
import { useSelectChain } from "@/features/wallet/hooks/use-select-chain"
import {
  formatAddress,
  formatPercent,
  formatTokenAmount,
  parseTokenAmount,
} from "@/lib/format"
import { useSession } from "@/providers/session-provider"

const DECIMALS = 18

export function StakeForm() {
  const { chain, capabilities } = useSession()
  const info = useStakingInfo()
  const actions = useStakeActions()
  const openWallet = useOpenWallet()
  const { selectChain, isPending: switching } = useSelectChain()
  const [amount, setAmount] = useState("")
  const parsed = parseTokenAmount(amount, DECIMALS)
  const apy = Number(info.apyBps) / 100
  const needsApproval = parsed != null && parsed > 0n && info.allowance < parsed
  const onSepolia = chain?.id === sepolia.id

  if (!onSepolia) {
    return (
      <Panel className="flex flex-col gap-3">
        <p className="text-sm text-muted-foreground">
          Staking only runs on Sepolia, so you can try it without real funds.
          {capabilities.isDemo
            ? " Demo can switch the preview network, but mint and stake still need your wallet."
            : " Switch this wallet to Sepolia, then mint free DTT."}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            loading={switching}
            onClick={() => selectChain(sepolia.id)}
          >
            Switch to Sepolia
          </Button>
          {capabilities.isDemo ? (
            <Button type="button" variant="secondary" onClick={openWallet}>
              Connect wallet
            </Button>
          ) : null}
        </div>
      </Panel>
    )
  }

  if (!info.deployment) {
    return (
      <p className="text-sm text-muted-foreground">
        The test pool is not configured for this network.
      </p>
    )
  }

  const overBalance = parsed != null && parsed > info.walletBalance
  const overStake = parsed != null && parsed > info.staked
  const yearly =
    parsed == null
      ? "—"
      : `${formatTokenAmount((parsed * info.apyBps) / 10_000n, DECIMALS)} DTT`

  const stake = () => {
    if (capabilities.isDemo) {
      openWallet()
      return
    }
    if (!parsed) return
    if (needsApproval) void actions.approve(parsed)
    else void actions.stake(parsed)
  }

  let stakeLabel = "Stake"
  if (capabilities.isDemo) stakeLabel = "Connect wallet to stake"
  else if (!parsed || parsed === 0n) stakeLabel = "Enter an amount"
  else if (overBalance) stakeLabel = "Not enough DTT"
  else if (needsApproval) stakeLabel = "1. Approve"
  else stakeLabel = "Stake"

  return (
    <FieldGroup className="gap-4">
      {capabilities.isDemo ? (
        <Panel className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">
            This is a public demo wallet, so Stake, Unstake, and Claim cannot
            sign. Connect your wallet on Sepolia, mint 1,000 DTT, then stake.
          </p>
          <Button type="button" onClick={openWallet}>
            Connect wallet
          </Button>
        </Panel>
      ) : (
        <MintPanel
          pending={actions.pending}
          onMint={() => void actions.mint()}
        />
      )}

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
          disabled={
            !capabilities.isDemo &&
            (!capabilities.canSwap ||
              parsed == null ||
              parsed === 0n ||
              overBalance)
          }
          loading={actions.pending}
          className="h-16 text-base font-semibold tracking-wider uppercase"
          onClick={stake}
        >
          {stakeLabel}
        </Button>
        <Button
          type="button"
          size="lg"
          variant="secondary"
          disabled={
            !capabilities.isDemo &&
            (!capabilities.canSwap ||
              parsed == null ||
              parsed === 0n ||
              overStake)
          }
          loading={actions.pending}
          className="h-16 text-base font-semibold tracking-wider uppercase"
          onClick={() => {
            if (capabilities.isDemo) {
              openWallet()
              return
            }
            if (!parsed) return
            void actions.unstake(parsed)
          }}
        >
          {capabilities.isDemo ? "Connect to unstake" : "Unstake"}
        </Button>
      </div>

      <Button
        type="button"
        size="lg"
        variant="outline"
        disabled={
          !capabilities.isDemo && (!capabilities.canSwap || info.reward === 0n)
        }
        loading={actions.pending}
        className="h-14 text-sm font-semibold tracking-wider uppercase"
        onClick={() => {
          if (capabilities.isDemo) {
            openWallet()
            return
          }
          void actions.claim()
        }}
      >
        {capabilities.isDemo
          ? "Connect to claim"
          : `Claim rewards · ${formatTokenAmount(info.reward, DECIMALS)} DTT`}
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

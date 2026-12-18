const MODES = [
  {
    title: "Demo",
    body: "Read-only look at a public wallet. Balances and charts are live. Nothing can be signed.",
  },
  {
    title: "Testnet · Sepolia",
    body: "Your wallet, play tokens. Mint free DTT and stake them. You still need a little Sepolia ETH for gas.",
  },
  {
    title: "Mainnet · Arbitrum or Base",
    body: "Your wallet and real funds. This is where swaps run. Staking is not available here.",
  },
] as const

export function ModeGuide({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={compact ? "flex flex-col gap-2" : "flex flex-col gap-3"}>
      {MODES.map((mode) => (
        <li key={mode.title} className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{mode.title}.</span>{" "}
          {mode.body}
        </li>
      ))}
    </ul>
  )
}

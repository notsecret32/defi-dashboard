# DeFi Dashboard

Non-custodial web interface for managing crypto assets on EVM networks (**Arbitrum**, **Base**, **Sepolia**). Connect a wallet, track portfolio value, swap tokens, and stake for yield — with no app backend or database. The browser talks directly to smart contracts and public crypto APIs.

🔗 **Live Demo:** _coming after Stage 6 deploy_  
🎨 **Design:** [DeFi Dashboard (Figma)](https://www.figma.com/design/1w8KPqR6Mf845KUeYna1VI/DeFi-Dashboard)  
📋 **Plan:** Notion — `Подготовка к Web3` → [План разработки пет-проекта](https://app.notion.com/p/42f15fe4afe58095948ff8c4f4f506de)

<!-- After deploy: ![Preview](./docs/preview.gif) -->

---

### Quick test (no personal funds required)

- **Demo Mode:** _View demo wallet_ injects a public address so recruiters can load real on-chain balances and charts without connecting an extension.
- **Testnet Faucet:** On **Sepolia**, _Mint Test Tokens_ mints free test ERC-20s for trying swap and staking flows.

---

### Features

- **Portfolio** — Multicall3 balances (native + ERC-20), DefiLlama USD prices, allocation table, historical value chart (Recharts).
- **Swap** — LI.FI quotes, price impact, slippage tolerance, full lifecycle `allowance` → `approve` → `swap` with explorer-linked toasts.
- **Staking** — Sepolia staking pool: live APY / staked balance / rewards; Stake, Unstake, Claim via `wagmi` writes + receipt tracking; Max-aware inputs.
- **Wallet & networks** — Reown AppKit + wagmi (MetaMask, Rabby, WalletConnect, …); unsupported-chain detection with one-click **Switch Network**.

---

### Tech stack

| Layer | Choice                                                          |
| ----- | --------------------------------------------------------------- |
| App   | Next.js (App Router), React, TypeScript, Bun                    |
| Data  | TanStack Query                                                  |
| Web3  | `wagmi`, `viem`, Reown AppKit (`@reown/appkit` + wagmi adapter) |
| APIs  | LI.FI (`li.quest`), DefiLlama                                   |
| UI    | Tailwind CSS, shadcn/ui, Recharts                               |

---

### Local setup

```bash
git clone https://github.com/notsecret32/defi-dashboard.git
cd defi-dashboard
bun install
```

Create `.env.local` (get a free Reown Project ID at [reown.com](https://reown.com/)):

```env
NEXT_PUBLIC_PROJECT_ID=your_project_id
```

```bash
bun dev
```

Useful scripts: `bun run typecheck`, `bun run lint`, `bun run build`.

### Sepolia staking pool

The faucet and stake forms read addresses from `contracts/addresses.ts`. Until that map is filled, the UI explains that the pool is not deployed.

1. Open [Remix](https://remix.ethereum.org/) and paste `contracts/solidity/DashboardStaking.sol`.
2. Compile with Solidity `0.8.24`.
3. Deploy `TestToken` to Sepolia, then `StakingPool` with the token address and `800` (8% APY, in basis points).
4. Call `TestToken.setMinter(poolAddress)` once.
5. Paste both addresses into `STAKING_BY_CHAIN` for Sepolia.

`Mint` in the header calls `mint()` and credits 1000 DTT. Stake still needs a small amount of Sepolia ETH for gas.

---

### Build stages (summary)

1. Web3 providers + chains (Arbitrum, Base, Sepolia)
2. Dashboard shell, Connect, Demo Mode, Switch Network
3. Portfolio reads + chart
4. Swap (LI.FI + approve/swap)
5. Staking contract + Sepolia faucet
6. Mobile polish, preview GIF, Vercel + README live link

Details and checkboxes live in the Notion plan linked above.

# DeFi Dashboard

Non-custodial web interface for managing crypto assets on EVM networks (**Arbitrum**, **Base**, **Sepolia**). Connect a wallet, track portfolio value, swap tokens, and stake for yield — with no app backend or database. The browser talks directly to smart contracts and public crypto APIs.

🔗 **Live Demo:** _coming after Stage 6 deploy_  
🎨 **Design:** [DeFi Dashboard (Figma)](https://www.figma.com/design/1w8KPqR6Mf845KUeYna1VI/DeFi-Dashboard)  
📋 **Plan:** Notion — `Подготовка к Web3` → [План разработки пет-проекта](https://app.notion.com/p/42f15fe4afe58095948ff8c4f4f506de)

<!-- After deploy: ![Preview](./docs/preview.gif) -->

---

### Quick test (no personal funds required)

- **Demo:** read-only view of a public wallet (`vitalik.eth`). Balances and charts are live. Swap and staking cannot sign — connect your own wallet for that.
- **Testnet (Sepolia):** connect a wallet, switch to Sepolia, then **Mint 1,000 DTT** on the staking page. You still need a little Sepolia ETH for gas. Staking lives here; swaps usually do not.
- **Mainnet (Arbitrum, Base):** connect a wallet and swap real funds. Staking is not on these networks.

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

Already deployed. Addresses live in `contracts/addresses.ts`.

- Token (DTT): [`0xBa8bdD0C3eFbf7F12777AC240D985203BBa15f6a`](https://sepolia.etherscan.io/address/0xBa8bdD0C3eFbf7F12777AC240D985203BBa15f6a)
- Pool, 8% APY: [`0xAAD6fFF6174a6a9bd9E831163b608808f156e7d8`](https://sepolia.etherscan.io/address/0xAAD6fFF6174a6a9bd9E831163b608808f156e7d8)

On the staking page, **Mint 1,000 DTT** calls `mint()` on Sepolia. Staking still needs a little Sepolia ETH for gas. Source: `contracts/solidity/DashboardStaking.sol`.

---

### Build stages (summary)

1. Web3 providers + chains (Arbitrum, Base, Sepolia)
2. Dashboard shell, Connect, Demo Mode, Switch Network
3. Portfolio reads + chart
4. Swap (LI.FI + approve/swap)
5. Staking contract + Sepolia faucet
6. Mobile polish, preview GIF, Vercel + README live link

Details and checkboxes live in the Notion plan linked above.

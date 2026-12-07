# DeFi Dashboard

Non-custodial interface for managing crypto assets across EVM networks (Arbitrum, Base, Sepolia). Combines portfolio tracking, token swaps, and staking in a single dashboard.

🔗 **Live Demo:** [https://vercel.app](https://vercel.app)  
🎨 **Design:** [Libermall DEX — DeFi Ecosystem UI Kit (Figma)](https://figma.com)

![Preview](./docs/preview.gif)

---

### Quick Test (No Personal Wallet Required)

- **Demo Mode:** Clicking _"View Demo Wallet"_ on the home screen loads real on-chain balances and history from a public address.
- **Testnet Faucet:** When connecting an empty wallet on Sepolia, a _"Mint Test Tokens"_ button appears in the header to mint test ERC-20 tokens in one click for testing swaps and staking.

---

### Features

- **Portfolio:** On-chain balance fetching for native and ERC-20 tokens, USD conversion, asset allocation breakdown, and historical value chart.
- **Swap:** Real-time quotes, Price Impact calculation, custom Slippage Tolerance settings, and full transaction lifecycle (`allowance` → `approve` → `swap`).
- **Staking:** Deposit, withdraw, and claim rewards directly from the smart contract. Live APY display and a _Max_ button that accounts for gas fees.
- **Wallet & Networks:** Support for MetaMask, Rabby, and WalletConnect; ENS name resolution; automatic unsupported network detection with a one-click _Switch Network_ prompt.

---

### Tech Stack

- **Frontend:** React 19, TypeScript, Next.js (App Router), TanStack Query
- **Web3:** `wagmi`, `viem`, RainbowKit
- **APIs:** 1inch / LI.FI API (swap routing), DefiLlama API (token prices)
- **UI:** Tailwind CSS, `shadcn/ui`, Recharts

---

### Local Setup

```bash
git clone https://github.com/notsecret32/defi-dashboard.git
cd defi-dashboard
bun install
```

Create a `.env.local` file based on `.env.example`:

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id
NEXT_PUBLIC_ALCHEMY_API_KEY=your_api_key
```

Run the development server:

```bash
bun dev
```

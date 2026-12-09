# DeFi Dashboard — Agent Brief

Source of truth for product, roadmap, and folder layout:
**Notion** → workspace `Alexander Skvorchevsky` → Web3 Prep → [Pet project development plan](https://app.notion.com/p/42f15fe4afe58095948ff8c4f4f506de).

Fetch that page via Notion MCP before planning or changing scope. Do not invent a parallel roadmap.

`CLAUDE.md` only `@`-includes this file. Durable agent rules also live in `.cursor/rules/*.mdc`.

---

## Purpose (why this repo exists)

Portfolio + learning vehicle for a **middle+/senior** Frontend / Web3 role:

- Show production-shaped React/TS architecture (`features/`, typed contracts, multi-chain config).
- Prove hands-on understanding of the Web3 stack (wagmi / viem / Reown AppKit, Multicall, approve → swap, staking writes).
- Stay explainable in interviews: the owner must be able to walk through every major hook and tradeoff.

### Mentor mode (default — see `.cursor/rules/mentor-mode.mdc`)

Agents **teach**, never ghostwrite product code. Full reply shape and wording rules live in `.cursor/rules/mentor-mode.mdc` — follow that file.

- **Forbidden by default:** writing/editing app code, scaffolds, PR-ready diffs, “finish Stage N” for the owner.
- **Required reply order:** (1) where we are in the Notion stages + repo, (2) what this stage is for, (3) theory in plain connected prose, (4) practice plan, (5) stop and leave coding to the owner.
- **Wording:** match how the user writes; keep explanations simple and clear; prefer everyday words over transliterated jargon. Prefer connected paragraphs over list/table dumps in the theory block. Depth stays middle+/senior — plain wording ≠ shallow content. Code identifiers stay as in the codebase.
- **Tiny teaching snippets** (pseudocode / few lines) OK if labeled as examples — not a complete feature.
- **Exit hatch only when explicit:** e.g. “exit mentor mode”, “write the code for me”, “finish Stage N entirely”. Vague “help” stays mentor.

---

## Product (from Notion)

**DeFi Dashboard** — non-custodial web UI for crypto assets on EVM (**Arbitrum**, **Base**, **Sepolia**).

No app backend / DB. Browser talks to smart contracts + public crypto APIs.

| Area               | UX                                                         | Under the hood                                                                                   |
| ------------------ | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| **Portfolio**      | USD total, history chart, asset table with allocation      | `wagmi` Multicall3 balances → `bigint` + decimals → DefiLlama prices/history                     |
| **Swap**           | Give/Receive, price impact, slippage, execute              | LI.FI (`li.quest`) quote + calldata → allowance check → Approve → Swap via wallet                |
| **Staking**        | APY card, staked balance, rewards, Stake / Unstake / Claim | Sepolia staking contract; `useWriteContract` + receipt wait                                      |
| **Demo Mode**      | “View demo wallet”                                         | Inject public address (e.g. `0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045`) via `useActiveAddress` |
| **Testnet Faucet** | “Mint Test Tokens” (Sepolia only)                          | Call test ERC-20 `mint()` (~1000 tokens)                                                         |

**Design:** Figma [DeFi Dashboard](https://www.figma.com/design/1w8KPqR6Mf845KUeYna1VI/DeFi-Dashboard) (`fileKey` `1w8KPqR6Mf845KUeYna1VI`). MVP screens from **UI Design** (Home / dashboard shell, Swap, Staking, wallet chrome). Out of MVP unless Notion changes: Game UI, Mobile, Extension, Telegram.

**Stack:** Next.js App Router, React, TypeScript, Bun, Tailwind + shadcn/ui, TanStack Query, wagmi, viem, Reown AppKit, Recharts, DefiLlama, LI.FI, Vercel.

---

## Sources of truth

1. Notion plan (link above) — scope, stages, architecture.
2. Figma UI Design — visuals / UX.
3. This repo — implementation patterns already on disk.
4. `README.md` — public mirror of the product story; keep honest about Live Demo until deployed.

Notion wins on scope/order. Figma wins on UI details. If Notion MCP is not on workspace `Alexander Skvorchevsky`, stop and ask to reconnect.

**Figma MCP budget:** Starter/View ≈ 20 reads/month. Prefer `node-id` URLs; one metadata pass → targeted frame reads only.

---

## Development pipeline (Notion)

1. Web3 layer — wagmi / viem / Reown AppKit, SSR-safe providers, chains.
2. UI — Figma → shadcn, dark theme.
3. Read path — balances, prices, skeletons / empty states.
4. Write path — LI.FI + staking, toasts + explorer links, errors.
5. Deploy — Vercel, `docs/preview.gif`, polish `README.md`.

### Stage checklist (track against Notion; mark done only when true in repo)

**Stage 1 — Infra & wallet (D1–2)**  
`bun add wagmi viem @tanstack/react-query @reown/appkit @reown/appkit-adapter-wagmi` · Reown Project ID · `.env.local` (`NEXT_PUBLIC_PROJECT_ID`) · `config/wagmi.ts` (Arbitrum, Base, Sepolia, `ssr: true`, WagmiAdapter + cookie storage) · `ContextProvider` in root layout (`WagmiProvider` + `QueryClientProvider` + `createAppKit`, cookie hydration) · forced dark `html`.

**Stage 2 — Shell & Demo (D3–4)**  
Dashboard layout + nav (Portfolio / Swap / Staking) · AppKit-backed `ConnectButton` themed · wrong-network → Switch Network · Demo Mode button.

**Stage 3 — Portfolio (D5–7)**  
Token config · `usePortfolioBalances` (native + Multicall ERC-20) · DefiLlama prices · USD summary + table · skeletons / empty · Recharts 7d/30d.

**Stage 4 — Swap (D8–10)**  
Swap widget + slippage popover · `useSwapQuote` (LI.FI, 500ms debounce) · `useTokenAllowance` · Approve → Swap button machine · toasts (signing / pending / success explorer / reject / OOG).

**Stage 5 — Staking & faucet (D11–12)**  
Deploy test ERC-20 + staking on Sepolia (Remix) · `contracts/addresses.ts` + ABI `as const` · Mint Test Tokens · Stake / Unstake / Claim with Max · `useWaitForTransactionReceipt`.

**Stage 6 — Polish & ship (D13–14)**  
Mobile 375px · `docs/preview.gif` · Vercel env · Live Demo link in README.

Current repo snapshot: marketing landing under `app/(landing)/` + `features/landing/`; Stage 1 Web3 layer is in progress (`wagmi` / `viem` / Reown AppKit, `config/wagmi.ts`, `features/wallet` providers + Connect). Prefer Notion’s **feature tree** below over any leftover root `hooks/` wording (hooks live under `features/<domain>/hooks/`).

---

## Target tree (Notion feature-based)

```text
app/                         # routing + page composition only
  (landing)/                 # existing marketing (keep until dashboard ships)
  (dashboard)/               # Header, network, Demo Mode
    page.tsx                 # Portfolio /
    swap/page.tsx
    staking/page.tsx
  layout.tsx                 # fonts, metadata, ContextProvider (AppKit + wagmi)
features/
  wallet/                    # Connect, NetworkSwitcher, DemoMode, useActiveAddress, ContextProvider
  portfolio/                 # chart, table, balances hooks, defillama service
  swap/                      # SwapCard, quotes, allowance, execute, lifi service
  staking/                   # card, forms, faucet, stake hooks
  landing/                   # existing marketing sections
contracts/                   # abi/ (as const), addresses by chainId, tokens
config/                      # chains.ts, wagmi.ts
components/ui + shared/      # shadcn + TokenIcon, ExplorerLink, EmptyState
lib/                         # format, math (bigint/slippage), cn
types/                       # Token, TokenWithBalance, tx statuses
```

Key review points from Notion:

- Domain isolation under `features/<domain>/`.
- Single address source: `useActiveAddress` (real **or** demo) — portfolio/swap/staking consume it only.
- `contracts/` keyed by `chainId` so network switches do not hardcode one chain.

Prefer **direct `@/` imports**; no barrel `index.ts` unless the user asks. Package manager: **Bun**.

---

## Middle+ / senior bar (Notion + gaps to close)

Notion already sets a strong bar (feature folders, Multicall, bigint, Demo Mode, two-step approve). Agents must also enforce:

| Area                | Expectation                                                                                                                            |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Types**           | `Address` / `Hex` from viem; amounts as `bigint` until formatters; ABI `as const`; discriminated unions for tx UI state                |
| **Query**           | Stable query keys; sensible `staleTime` for prices vs balances; no refetch storms on keystrokes (swap debounce stays 500ms)            |
| **UX states**       | Loading · empty · error · wrong network · wallet disconnected — every read/write surface                                               |
| **Security**        | Never handle seeds/private keys; show spender + amount before Approve; never hide price impact / slippage; validate chain before write |
| **Errors**          | User-readable RPC/user-reject/insufficient-gas; keep raw cause for debug; explorer link on success                                     |
| **Math**            | Slippage and USD math in `lib/math.ts` with tests — no float wei                                                                       |
| **Tests**           | Unit tests for `lib/format`, `lib/math`, and pure quote/allowance helpers; critical hooks tested where practical                       |
| **A11y**            | Labels on icon buttons, focus rings, dialogs keyboard-usable                                                                           |
| **Quality gate**    | After substantive edits: `bun run typecheck` && `bun run lint`                                                                         |
| **Scope control**   | No drive-by refactors, unsolicited deps, or Game/Mobile/Extension work                                                                 |
| **Stretch (later)** | Tx history via API and/or simulation — only after core stages; useful interview stories                                                |

README must not claim Live Demo / GIF until they exist.

---

## Env

```env
NEXT_PUBLIC_PROJECT_ID=...
# Optional RPC keys if public endpoints are insufficient — document in .env.example when added
```

Secrets only in `.env.local`. Ship `.env.example` without real values. Reown AppKit / WalletConnect Project ID: https://reown.com/

---

## Agent do / don’t

**Do**

- Stay in mentor mode unless the user explicitly opts out (see above).
- Re-read Notion plan when starting a stage or answering “what’s next?”.
- Follow mentor reply order: stage → purpose → theory in plain words → practice → stop.
- Teach Web3 at middle+/senior depth in plain wording; leave all product implementation to the owner.
- When reviewing their code: critique against the senior bar; ask clarifying questions; do not rewrite the feature.
- Flag weak spots the owner must close themselves.
- If they _did_ opt out of mentor: follow the feature tree (`features/<domain>/`); run `bun run typecheck` && `bun run lint` after substantive edits.

**Don’t**

- Write or edit application code while mentor mode is on.
- Dump jargon-heavy theory, bullet farms, or tables where plain connected paragraphs would teach better.
- Skip Demo Mode / wrong-network / empty-error states in plans or reviews.
- Store secrets in git or log private key material.
- Burn Figma MCP quota on whole-file dumps.
- Commit / push / open PRs unless asked.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

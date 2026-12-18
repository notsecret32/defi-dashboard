export const navigation = [
  { label: "Home", href: "/" },
  { label: "Exchange", href: "/swap" },
  { label: "Staking", href: "/staking" },
] as const

export const footerLinks = [
  { label: "FAQ", href: "/#faq" },
  { label: "Swap", href: "/swap" },
  { label: "Staking", href: "/staking" },
] as const

export const faqItems = [
  {
    question: "What is the difference between Demo, Testnet, and Mainnet?",
    answer:
      "Demo only views a public wallet — balances are live, signing is off. Testnet is Sepolia: connect your wallet, mint free DTT, and stake. Mainnet is Arbitrum or Base: swaps use real funds. Staking is not on mainnet.",
  },
  {
    question: "Why can't I swap or stake in Demo?",
    answer:
      "Demo uses someone else's public address, so this app cannot sign for it. Connect your wallet. The banner and the action button both open the wallet modal.",
  },
  {
    question: "How do I get tokens for staking?",
    answer:
      "Connect a wallet, switch to Sepolia, and press Mint 1,000 DTT on the staking page. You still need a little Sepolia ETH for gas — use the faucet link next to Mint.",
  },
  {
    question: "Where do swaps work?",
    answer:
      "On Arbitrum and Base, with your own wallet. Quotes can load in demo, but the swap is signed only after you connect. Sepolia usually has no swap route.",
  },
  {
    question: "Do I keep control of my tokens?",
    answer:
      "Yes. The app is non-custodial. Tokens move only when you approve, swap, mint, stake, unstake, or claim in your wallet.",
  },
] as const

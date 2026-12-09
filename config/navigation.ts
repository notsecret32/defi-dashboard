export const navigation = [
  { label: "Exchange", href: "/swap" },
  { label: "Liquidity", href: "/liquidity" },
  { label: "Staking", href: "/staking" },
  { label: "Farms", href: "/farms" },
  { label: "Token", href: "/token" },
  { label: "Referral", href: "/referral" },
] as const

export const footerLinks = [
  { label: "Developer", href: "#" },
  { label: "Blog", href: "#" },
  { label: "FAQ", href: "#faq" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of use", href: "#" },
] as const

export const faqItems = [
  {
    question: "What products does StenBit provide?",
    answer:
      "StenBit is a non-custodial DeFi platform for swapping, liquidity, staking, and yield farming across major chains — with a focus on seamless TON and cross-chain flows.",
  },
  {
    question: "How do I buy Bitcoin on StenBit?",
    answer:
      "Connect your wallet, open Exchange, select the asset you want to spend and BTC as the destination, then confirm the swap. Rates and fees are shown before you sign.",
  },
  {
    question: "Where is StenBit based?",
    answer:
      "StenBit is a decentralized protocol. The interface is available globally; always follow the regulations that apply in your jurisdiction.",
  },
  {
    question: "Can U.S. citizens use StenBit?",
    answer:
      "Access may be restricted based on your region and local rules. Please review our terms and applicable laws before connecting a wallet.",
  },
  {
    question: "What is crypto?",
    answer:
      "Cryptocurrency is digital money secured by cryptography and recorded on blockchains. You can hold, send, and trade it without traditional banks as intermediaries.",
  },
  {
    question: "How to trade crypto on StenBit?",
    answer:
      "Connect a wallet, pick a pair on Exchange, enter the amount, review the quote, and confirm the transaction in your wallet. Assets stay under your control.",
  },
] as const

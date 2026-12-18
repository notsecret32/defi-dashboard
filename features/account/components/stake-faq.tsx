import { Panel } from "@/components/shared/panel"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const FAQ_ITEMS = [
  {
    question: "How do I try staking here?",
    answer:
      "Connect your wallet and switch to Sepolia. Mint 1,000 DTT (free, aside from gas), approve the pool, then stake. Demo mode can only preview the pool — it cannot sign.",
  },
  {
    question: "What is staking?",
    answer:
      "Staking means locking tokens in a smart contract to help secure a network or pool. In return you can earn rewards over time.",
  },
  {
    question: "What does APY mean?",
    answer:
      "APY is the estimated yearly reward rate. The real rate can change when more people stake or when pool rewards update.",
  },
  {
    question: "Can I unstake anytime?",
    answer:
      "Yes in this pool. Unstake sends DTT back to your wallet in the same transaction. There is no lockup.",
  },
  {
    question: "Where do rewards come from?",
    answer:
      "Rewards are paid by the staking contract according to its rules. Always check the pool details and contract address before you stake.",
  },
  {
    question: "Do I keep control of my tokens?",
    answer:
      "This app is non-custodial: you sign every action with your wallet. Tokens move only when you approve a stake, unstake, or claim transaction.",
  },
] as const

export function StakeFaq() {
  return (
    <Panel className="flex flex-col gap-4">
      <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
        FAQ
      </h2>

      <Accordion
        type="single"
        collapsible
        className="rounded-none border-0 border-transparent"
      >
        {FAQ_ITEMS.map((item, index) => (
          <AccordionItem
            key={item.question}
            value={`item-${index}`}
            className="border-b border-border/60 data-open:bg-transparent"
          >
            <AccordionTrigger className="px-0 py-4 text-left text-sm font-medium text-foreground hover:no-underline">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="px-0 pb-4 text-sm leading-6 text-muted-foreground">
              <p>{item.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Panel>
  )
}

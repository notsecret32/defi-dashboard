import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqItems } from "@/config/navigation"

export function FaqSection() {
  return (
    <section id="faq" className="px-6 py-16 md:py-24">
      <div className="mx-auto w-full max-w-7xl">
        <h2 className="mb-10 text-center font-display text-4xl font-bold tracking-wide text-foreground sm:text-6xl md:mb-14 md:text-7xl">
          Got questions?
        </h2>

        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          className="rounded-none border-0 border-transparent"
        >
          {faqItems.map((item, index) => (
            <AccordionItem
              key={item.question}
              value={`item-${index}`}
              className="border-b border-white/5 data-open:bg-transparent"
            >
              <AccordionTrigger className="px-0 py-8 text-left text-xl font-semibold text-foreground hover:no-underline **:data-[slot=accordion-trigger-icon]:size-6 **:data-[slot=accordion-trigger-icon]:text-foreground md:text-2xl">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="px-0 pb-8 text-base leading-6 tracking-wide text-foreground/80 md:text-base">
                <p>{item.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

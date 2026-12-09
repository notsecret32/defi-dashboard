import { cn } from "@/lib/utils"

import { Container } from "@/components/shared/container"

type CenteredProps = React.ComponentProps<"section">

/** Full-width centered state (empty, loading, connect wallet). */
export function Centered({ className, children, ...props }: CenteredProps) {
  return (
    <section className={cn("w-full", className)} {...props}>
      <Container className="flex min-h-[60svh] flex-col items-center justify-center gap-6 py-24 text-center">
        {children}
      </Container>
    </section>
  )
}

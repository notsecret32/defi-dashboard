import { Centered } from "@/components/shared/centered"
import { cn } from "@/lib/utils"

type LoadingProps = {
  title?: string
  description?: string
  className?: string
}

/** Full-page centered loading state, styled like ConnectWalletPrompt. */
export function Loading({
  title = "Loading",
  description = "Please wait a moment.",
  className,
}: LoadingProps) {
  return (
    <Centered
      className={cn(className)}
      aria-busy="true"
      aria-live="polite"
      role="status"
    >
      <div className="flex size-16 items-center justify-center rounded-lg bg-white/5">
        <span
          className="size-8 animate-spin rounded-full border-2 border-white/10 border-t-primary"
          aria-hidden
        />
      </div>
      <div className="flex max-w-md flex-col gap-3">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {title}
        </h1>
        <p className="text-base text-muted-foreground md:text-lg">
          {description}
        </p>
      </div>
    </Centered>
  )
}

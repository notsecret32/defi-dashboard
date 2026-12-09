import { cn } from "@/lib/utils"

type PageHeadingProps = {
  title: string
  description?: string
  className?: string
}

/** Shared page title + short description block. */
export function PageHeading({
  title,
  description,
  className,
}: PageHeadingProps) {
  return (
    <div className={cn("flex max-w-md flex-col gap-3", className)}>
      <h1 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
        {title}
      </h1>
      {description ? (
        <p className="text-sm text-muted-foreground md:text-base">
          {description}
        </p>
      ) : null}
    </div>
  )
}

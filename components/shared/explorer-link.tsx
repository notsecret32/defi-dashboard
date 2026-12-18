import { ExternalLink } from "lucide-react"

type ExplorerLinkProps = {
  href: string
  children: React.ReactNode
}

export function ExplorerLink({ href, children }: ExplorerLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 font-medium text-primary underline-offset-4 hover:underline"
    >
      {children}
      <ExternalLink className="size-3.5" aria-hidden />
    </a>
  )
}

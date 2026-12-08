"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const navigation = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Swap",
    href: "/swap",
  },
  {
    label: "Staking",
    href: "/staking",
  },
  {
    label: "Account",
    href: "/account",
  },
]

export function HeaderNavigation() {
  const pathname = usePathname()

  return (
    <nav className="h-16 rounded-2xl bg-card p-2">
      <ul className="flex h-full items-center gap-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href

          return (
            <li key={item.href} className="h-full">
              <Link
                href={item.href}
                className={cn(
                  "inline-flex w-25 items-center justify-center rounded-2xl py-3 uppercase",
                  isActive
                    ? "bg-accent font-semibold text-secondary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
                )}
              >
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

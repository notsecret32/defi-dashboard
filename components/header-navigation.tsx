"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { navigation } from "@/config/navigation"

export function HeaderNavigation() {
  const pathname = usePathname()

  return (
    <nav className="hidden h-16 items-center rounded-2xl bg-white/5 px-3 backdrop-blur-md md:flex">
      <ul className="flex h-full items-center gap-0.5">
        {navigation.map((item) => {
          const isActive = pathname === item.href

          return (
            <li key={item.href} className="h-full">
              <Link
                href={item.href}
                className={cn(
                  "inline-flex h-full items-center justify-center rounded-2xl px-5 py-3 text-sm uppercase transition-colors",
                  isActive
                    ? "bg-white/10 font-semibold text-foreground"
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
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

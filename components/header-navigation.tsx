"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { navigation } from "@/config/navigation"

export function HeaderNavigation({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname()

  return (
    <nav
      className={
        mobile
          ? "flex h-12 items-center overflow-x-auto rounded-lg bg-white/5 px-2"
          : "flex h-12 items-center rounded-lg bg-white/5 px-1.5 backdrop-blur-md"
      }
    >
      <ul className={cn("flex items-center gap-0.5", mobile && "w-full")}>
        {navigation.map((item) => {
          const isActive = pathname === item.href

          return (
            <li key={item.href} className={cn("h-full", mobile && "flex-1")}>
              <Link
                href={item.href}
                className={cn(
                  "inline-flex items-center justify-center rounded-lg py-3 text-sm uppercase transition-colors",
                  mobile ? "w-full px-2" : "px-4",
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

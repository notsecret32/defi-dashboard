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
          : "hidden h-16 items-center rounded-lg bg-white/5 px-3 backdrop-blur-md lg:flex"
      }
    >
      <ul className="flex items-center gap-0.5">
        {navigation.map((item) => {
          const isActive = pathname === item.href

          return (
            <li key={item.href} className="h-full">
              <Link
                href={item.href}
                className={cn(
                  "inline-flex w-25 items-center justify-center rounded-lg px-5 py-3 text-sm uppercase transition-colors",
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

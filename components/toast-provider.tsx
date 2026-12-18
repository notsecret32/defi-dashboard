"use client"

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react"

import { ExplorerLink } from "@/components/shared/explorer-link"
import { cn } from "@/lib/utils"

export type ToastInput = {
  title: string
  description?: string
  href?: string
  tone?: "info" | "success" | "error"
}

type Toast = ToastInput & { id: number }

type ToastContextValue = {
  push: (toast: ToastInput) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

const TONE_CLASS = {
  info: "border-border",
  success: "border-chart-3/50",
  error: "border-destructive/50",
} as const

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const push = useCallback((toast: ToastInput) => {
    const id = Date.now() + Math.random()
    setToasts((current) => [...current, { ...toast, id }])
    window.setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== id))
    }, 6000)
  }, [])

  const value = useMemo(() => ({ push }), [push])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-[min(100%-2rem,22rem)] flex-col gap-2"
        aria-live="polite"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(
              "pointer-events-auto rounded-lg border bg-card px-4 py-3 shadow-lg",
              TONE_CLASS[toast.tone ?? "info"]
            )}
          >
            <p className="text-sm font-medium text-foreground">{toast.title}</p>
            {toast.description ? (
              <p className="mt-1 text-sm text-muted-foreground">
                {toast.description}
              </p>
            ) : null}
            {toast.href ? (
              <p className="mt-2 text-sm">
                <ExplorerLink href={toast.href}>View on explorer</ExplorerLink>
              </p>
            ) : null}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider")
  }
  return context
}

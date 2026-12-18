"use client"

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react"
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react"

import { ExplorerLink } from "@/components/shared/explorer-link"
import { cn } from "@/lib/utils"

export type ToastInput = {
  title: string
  description?: string
  href?: string
  tone?: "info" | "success" | "error"
  duration?: number
}

type Toast = ToastInput & { id: number }

type ToastContextValue = {
  push: (toast: ToastInput) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

const TONE_CLASS = {
  info: "border-primary/40",
  success: "border-chart-3/60",
  error: "border-chart-4/70",
} as const

const TONE_ICON = {
  info: Info,
  success: CheckCircle2,
  error: AlertCircle,
} as const

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((item) => item.id !== id))
  }, [])

  const push = useCallback((toast: ToastInput) => {
    const id = Date.now() + Math.random()
    setToasts((current) => [...current.slice(-4), { ...toast, id }])
    window.setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== id))
    }, toast.duration ?? 7000)
  }, [])

  const value = useMemo(() => ({ push }), [push])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="pointer-events-none fixed right-4 bottom-4 z-[80] flex w-[min(100%-2rem,24rem)] flex-col gap-2"
        aria-live="polite"
      >
        {toasts.map((toast) => {
          const tone = toast.tone ?? "info"
          const Icon = TONE_ICON[tone]

          return (
            <div
              key={toast.id}
              role="status"
              className={cn(
                "pointer-events-auto flex animate-in gap-3 rounded-lg border bg-card px-4 py-3 shadow-2xl shadow-black/40 fade-in-0 slide-in-from-bottom-2",
                TONE_CLASS[tone]
              )}
            >
              <Icon
                className={cn(
                  "mt-0.5 size-4 shrink-0",
                  tone === "success" && "text-chart-3",
                  tone === "error" && "text-chart-4",
                  tone === "info" && "text-primary"
                )}
                aria-hidden
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">
                  {toast.title}
                </p>
                {toast.description ? (
                  <p className="mt-1 text-sm text-muted-foreground">
                    {toast.description}
                  </p>
                ) : null}
                {toast.href ? (
                  <p className="mt-2 text-sm">
                    <ExplorerLink href={toast.href}>
                      View on explorer
                    </ExplorerLink>
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                className="shrink-0 text-muted-foreground hover:text-foreground"
                aria-label="Dismiss notification"
                onClick={() => dismiss(toast.id)}
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>
          )
        })}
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

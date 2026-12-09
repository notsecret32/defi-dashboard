"use client"

import { Info } from "lucide-react"

import { Panel } from "@/components/shared/panel"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldTitle } from "@/components/ui/field"

const PRESETS = ["0.1", "0.5", "1"] as const

type SlippageProps = {
  value: string
  onChange: (value: string) => void
}

export function Slippage({ value, onChange }: SlippageProps) {
  const isCustom = !PRESETS.includes(value as (typeof PRESETS)[number])

  return (
    <Panel>
      <Field className="gap-4">
        <FieldTitle>
          Slippage Tolerance
          <button
            type="button"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="What is slippage tolerance?"
            title="Max price move you accept before the swap is cancelled"
          >
            <Info className="size-4" aria-hidden />
          </button>
        </FieldTitle>

        <div className="grid grid-cols-4 gap-2">
          {PRESETS.map((preset) => {
            const selected = value === preset
            return (
              <Button
                key={preset}
                type="button"
                variant={selected ? "default" : "secondary"}
                size="sm"
                onClick={() => onChange(preset)}
                className={
                  selected
                    ? "h-10 rounded-xl bg-foreground text-background shadow-none hover:brightness-100"
                    : "h-10 rounded-xl"
                }
              >
                {preset}%
              </Button>
            )
          })}

          <div className="relative flex items-center">
            <Input
              size="sm"
              type="text"
              inputMode="decimal"
              value={isCustom ? value : ""}
              placeholder="0.1"
              aria-label="Custom slippage percent"
              onChange={(event) => {
                const next = event.target.value.replace(/[^\d.]/g, "")
                onChange(next || "0.1")
              }}
              onFocus={() => {
                if (!isCustom) onChange(value)
              }}
              className="pr-7"
            />
            <span className="pointer-events-none absolute right-3 text-sm text-muted-foreground">
              %
            </span>
          </div>
        </div>
      </Field>
    </Panel>
  )
}

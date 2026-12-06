"use client"

import * as React from "react"
import { Eye, EyeOff } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export type ProviderField = {
  id: string
  label: string
  placeholder: string
  hint?: string
  secret?: boolean
}

type ProviderCardProps = {
  name: string
  description: string
  icon: React.ReactNode
  /** Token-based classes, e.g. "bg-primary text-primary-foreground" */
  tone: string
  fields: ProviderField[]
}

function KeyField({ field }: { field: ProviderField }) {
  const [visible, setVisible] = React.useState(false)
  const [value, setValue] = React.useState("")

  return (
    <div className="grid gap-2">
      <label htmlFor={field.id} className="text-sm font-bold">
        {field.label}
      </label>

      <div className="relative">
        <Input
          id={field.id}
          name={field.id}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          type={field.secret && !visible ? "password" : "text"}
          placeholder={field.placeholder}
          autoComplete="off"
          spellCheck={false}
          className={cn(field.secret && "pr-12")}
        />

        {field.secret && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? `Hide ${field.label}` : `Show ${field.label}`}
            aria-pressed={visible}
            className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center border-l-2 outline-none hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
          >
            {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        )}
      </div>

      {field.hint && (
        <p className="text-xs text-muted-foreground">{field.hint}</p>
      )}
    </div>
  )
}

export function ProviderCard({
  name,
  description,
  icon,
  tone,
  fields,
}: ProviderCardProps) {
  return (
    <Card className="gap-5 shadow-lg">
      <CardHeader>
        <div className="flex items-start gap-3">
          <span
            className={cn(
              "flex size-12 shrink-0 items-center justify-center border-2 shadow-sm",
              tone
            )}
          >
            {icon}
          </span>
          <div className="grid min-w-0 flex-1 gap-0.5">
            <CardTitle className="text-xl">{name}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
          <span className="shrink-0 border-2 bg-muted px-2 py-0.5 text-xs font-bold">
            Not connected
          </span>
        </div>
      </CardHeader>

      <CardContent className="grid gap-4">
        {fields.map((field) => (
          <KeyField key={field.id} field={field} />
        ))}
      </CardContent>

      <CardFooter className="flex-wrap justify-end gap-3">
        {/* TODO: wire up test + save */}
        <Button type="button" variant="outline">
          Test connection
        </Button>
        <Button type="button">Save {name} keys</Button>
      </CardFooter>
    </Card>
  )
}
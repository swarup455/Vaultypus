"use client"

import { Progress } from "@base-ui/react/progress"

import { cn } from "@/lib/utils"

type StorageProgressProps = {
  /** 0-100 */
  value: number
  label: string
  /** Token-based background class for the filled part, e.g. "bg-primary" */
  fillClassName?: string
  className?: string
}

export function StorageProgress({
  value,
  label,
  fillClassName = "bg-primary",
  className,
}: StorageProgressProps) {
  return (
    <Progress.Root value={value} aria-label={label} className={className}>
      <Progress.Track className="relative block h-6 w-full overflow-hidden border-2 bg-card shadow-xs">
        <Progress.Indicator
          className={cn(
            "block h-full border-r-2 transition-[width] duration-500 motion-reduce:transition-none",
            fillClassName
          )}
        />
      </Progress.Track>
    </Progress.Root>
  )
}

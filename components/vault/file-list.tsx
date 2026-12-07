"use client"

import { Download, Trash2, Upload } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { formatSize, type Category } from "./vault-data"

export function FileList({
  category,
  onUploadClick,
}: {
  category: Category
  onUploadClick: () => void
}) {
  const Icon = category.icon

  if (category.files.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 border-2 bg-card p-10 text-center shadow-md">
        <span
          className={cn(
            "flex size-14 items-center justify-center border-2 shadow-sm",
            category.tone
          )}
        >
          <Icon className="size-7" />
        </span>
        <div className="grid gap-1">
          <p className="font-heading text-lg font-bold">
            No {category.label.toLowerCase()} yet
          </p>
          <p className="text-sm text-muted-foreground">
            Upload your first {category.singular} to see it here.
          </p>
        </div>
        <Button onClick={onUploadClick}>
          <Upload />
          Upload files
        </Button>
      </div>
    )
  }

  return (
    <ul className="grid gap-3">
      {category.files.map((file) => (
        <li
          key={file.id}
          className="w-full min-w-0 flex items-center gap-3 border-2 bg-card p-3 shadow-sm"
        >
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center border-2",
              category.tone
            )}
          >
            <Icon className="size-5" />
          </span>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">{file.name}</p>
            <p className="text-xs text-muted-foreground">
              {formatSize(file.sizeMb)} &middot; Added {file.added.toLowerCase()}
            </p>
          </div>

          <div className="flex shrink-0 gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              aria-label={`Download ${file.name}`}
            >
              <Download />
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              aria-label={`Delete ${file.name}`}
            >
              <Trash2 />
            </Button>
          </div>
        </li>
      ))}
    </ul>
  )
}

"use client"

import * as React from "react"
import { CloudUpload, FileIcon, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { CATEGORIES, formatBytes } from "./vault-data"

export function UploadZone() {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = React.useState(false)
  const [queue, setQueue] = React.useState<File[]>([])

  function addFiles(list: FileList | null) {
    if (!list || list.length === 0) return
    setQueue((current) => [...current, ...Array.from(list)])
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setDragging(false)
    addFiles(e.dataTransfer.files)
  }

  return (
    <div className="grid gap-6">
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "flex flex-col items-center gap-5 border-2 border-dashed bg-card p-8 text-center shadow-md transition-all sm:p-12",
          dragging &&
          "translate-x-0.5 translate-y-0.5 bg-primary text-primary-foreground shadow-xs"
        )}
      >
        <span className="flex size-16 items-center justify-center border-2 bg-primary text-primary-foreground shadow-md">
          <CloudUpload className="size-8" />
        </span>

        <div className="grid gap-1">
          <p className="font-heading text-2xl font-black">
            {dragging ? "Drop to add files" : "Drag files here"}
          </p>
          <p
            className={cn(
              "text-sm",
              dragging ? "text-primary-foreground" : "text-muted-foreground"
            )}
          >
            or pick them from your device
          </p>
        </div>

        <input
          ref={inputRef}
          type="file"
          multiple
          className="sr-only"
          tabIndex={-1}
          aria-hidden
          onChange={(e) => {
            addFiles(e.target.files)
            e.target.value = ""
          }}
        />
        <Button type="button" size="lg" onClick={() => inputRef.current?.click()}>
          Choose files
        </Button>

        <div className="flex flex-wrap justify-center gap-2">
          {CATEGORIES
            .filter((c) => !["notes", "passwords"].includes(c.key))
            .map((c) => (
              <span
                key={c.key}
                className={cn(
                  "inline-flex items-center gap-1.5 border-2 px-2 py-1 text-xs font-bold shadow-xs",
                  c.tone
                )}
              >
                <c.icon className="size-3.5" />
                {c.label}
              </span>
            ))}
        </div>
      </div>

      {queue.length > 0 && (
        <div className="grid gap-3">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-heading text-lg font-bold">
              Ready to upload ({queue.length})
            </h3>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setQueue([])}
            >
              Clear all
            </Button>
          </div>

          <ul className="grid gap-3">
            {queue.map((file, i) => (
              <li
                key={`${file.name}-${i}`}
                className="flex items-center gap-3 border-2 bg-card p-3 shadow-sm"
              >
                <span className="flex size-10 shrink-0 items-center justify-center border-2 bg-muted">
                  <FileIcon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatBytes(file.size)}
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  aria-label={`Remove ${file.name}`}
                  onClick={() =>
                    setQueue((current) => current.filter((_, idx) => idx !== i))
                  }
                >
                  <X />
                </Button>
              </li>
            ))}
          </ul>

          {/* TODO: wire up the real upload action */}
          <Button type="button" size="lg" className="w-full sm:w-fit">
            Upload {queue.length} {queue.length === 1 ? "file" : "files"}
          </Button>
        </div>
      )}
    </div>
  )
}

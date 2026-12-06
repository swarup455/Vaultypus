"use client"

import * as React from "react"
import { Dialog } from "@base-ui/react/dialog"
import {
    ChevronLeft,
    ChevronRight,
    Download,
    ImageIcon,
    Trash2,
    X,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { FileList } from "./file-list"
import { formatSize, type Category, type VaultFile } from "./vault-data"

// Used when a file has no `src` yet (placeholder data).
const PLACEHOLDER_TONES = [
    "bg-primary",
    "bg-accent",
    "bg-secondary",
    "bg-muted",
]

function Picture({
    file,
    index,
    className,
    iconClassName,
}: {
    file: VaultFile
    index: number
    className?: string
    iconClassName?: string
}) {
    if (file.src) {
        return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
                src={file.src}
                alt={file.name}
                loading="lazy"
                className={cn("h-full w-full object-cover", className)}
            />
        )
    }

    return (
        <div
            role="img"
            aria-label={file.name}
            className={cn(
                "flex h-full w-full items-center justify-center text-foreground",
                PLACEHOLDER_TONES[index % PLACEHOLDER_TONES.length],
                className
            )}
        >
            <ImageIcon className={cn("size-10", iconClassName)} />
        </div>
    )
}

const navButtonClass =
    "absolute top-1/2 z-10 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center border-2 bg-card shadow-sm outline-none transition-all hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"

export function ImageGrid({
    category,
    onUploadClick,
}: {
    category: Category
    onUploadClick: () => void
}) {
    const files = category.files
    const [open, setOpen] = React.useState(false)
    const [index, setIndex] = React.useState(0)

    if (files.length === 0) {
        return <FileList category={category} onUploadClick={onUploadClick} />
    }

    const file = files[index] ?? files[0]

    function step(direction: 1 | -1) {
        setIndex((current) => (current + direction + files.length) % files.length)
    }

    return (
        <>
            <ul className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-5">
                {files.map((f, i) => (
                    <li key={f.id}>
                        <button
                            type="button"
                            onClick={() => {
                                setIndex(i)
                                setOpen(true)
                            }}
                            aria-label={`View ${f.name}`}
                            className="block aspect-square w-full cursor-pointer overflow-hidden border-2 bg-card shadow-md outline-none transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-x-0.5 active:translate-y-0.5 active:shadow-xs"
                        >
                            <Picture file={f} index={i} />
                        </button>
                    </li>
                ))}
            </ul>

            <Dialog.Root open={open} onOpenChange={setOpen}>
                <Dialog.Portal>
                    <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/70" />

                    <Dialog.Popup
                        onKeyDown={(e) => {
                            if (e.key === "ArrowLeft") step(-1)
                            if (e.key === "ArrowRight") step(1)
                        }}
                        className="fixed top-1/2 left-1/2 z-50 grid max-h-[92vh] w-[min(92vw,56rem)] -translate-x-1/2 -translate-y-1/2 grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden border-2 bg-card text-card-foreground shadow-xl outline-none"
                    >
                        <div className="flex items-center justify-between gap-3 border-b-2 p-3 sm:p-4">
                            <div className="min-w-0">
                                <Dialog.Title className="truncate font-heading text-lg font-black">
                                    {file.name}
                                </Dialog.Title>
                                <Dialog.Description className="text-xs text-muted-foreground">
                                    {formatSize(file.sizeMb)} &middot; Added{" "}
                                    {file.added.toLowerCase()}
                                </Dialog.Description>
                            </div>
                            <Dialog.Close
                                aria-label="Close"
                                className="flex size-9 shrink-0 cursor-pointer items-center justify-center border-2 bg-card shadow-xs outline-none hover:bg-destructive hover:text-destructive-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                            >
                                <X className="size-4" />
                            </Dialog.Close>
                        </div>

                        <div className="relative flex min-h-0 items-center justify-center bg-muted p-4 sm:p-8">
                            {files.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        aria-label="Previous image"
                                        onClick={() => step(-1)}
                                        className={cn(navButtonClass, "left-2 sm:left-3")}
                                    >
                                        <ChevronLeft className="size-5" />
                                    </button>
                                    <button
                                        type="button"
                                        aria-label="Next image"
                                        onClick={() => step(1)}
                                        className={cn(navButtonClass, "right-2 sm:right-3")}
                                    >
                                        <ChevronRight className="size-5" />
                                    </button>
                                </>
                            )}

                            <div className="max-h-[60vh] w-full overflow-hidden border-2 bg-card shadow-md">
                                {file.src ? (
                                    <Picture
                                        file={file}
                                        index={index}
                                        className="max-h-[60vh] object-contain"
                                    />
                                ) : (
                                    <div className="aspect-video">
                                        <Picture
                                            file={file}
                                            index={index}
                                            iconClassName="size-20"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 p-3 sm:p-4">
                            <p className="text-sm font-bold">
                                {index + 1} of {files.length}
                            </p>
                            <div className="flex gap-2">
                                {/* TODO: wire up download + delete */}
                                <Button type="button" size="sm" variant="outline">
                                    <Download />
                                    Download
                                </Button>
                                <Button type="button" size="sm" variant="outline">
                                    <Trash2 />
                                    Delete
                                </Button>
                            </div>
                        </div>
                    </Dialog.Popup>
                </Dialog.Portal>
            </Dialog.Root>
        </>
    )
}
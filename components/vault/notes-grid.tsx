"use client"

import * as React from "react"
import { Dialog } from "@base-ui/react/dialog"
import { ArrowUpRight, Plus, Save, StickyNote, Trash2, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

import type { Category } from "./vault-data"

// Cards cycle through the theme colours so the grid feels like a wall of notes.
const NOTE_TONES = [
    "bg-primary text-primary-foreground",
    "bg-accent text-accent-foreground",
    "bg-secondary text-secondary-foreground",
    "bg-card text-card-foreground",
]

function countWords(text: string) {
    return text.trim().split(/\s+/).filter(Boolean).length
}

export function NotesGrid({ category }: { category: Category }) {
    const notes = category.files

    const [open, setOpen] = React.useState(false)
    // -1 means a brand new note
    const [index, setIndex] = React.useState(-1)
    const [title, setTitle] = React.useState("")
    const [body, setBody] = React.useState("")

    const isNew = index === -1

    function openNote(i: number) {
        setIndex(i)
        setTitle(notes[i]?.name ?? "")
        setBody(notes[i]?.body ?? "")
        setOpen(true)
    }

    return (
        <>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {/* New note tile */}
                <li>
                    <button
                        type="button"
                        onClick={() => openNote(-1)}
                        className="group flex h-full min-h-52 w-full cursor-pointer flex-col items-center justify-center gap-3 border-2 border-dashed bg-card p-6 text-center outline-none transition-all hover:-translate-y-1 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-0"
                    >
                        <span className="flex size-14 items-center justify-center border-2 bg-primary text-primary-foreground transition-transform group-hover:rotate-90">
                            <Plus className="size-7" />
                        </span>
                        <span className="font-heading text-lg font-black">New note</span>
                        <span className="text-xs text-muted-foreground">
                            Write something worth keeping
                        </span>
                    </button>
                </li>

                {notes.map((note, i) => {
                    const text = note.body ?? ""
                    return (
                        <li key={note.id}>
                            <button
                                type="button"
                                onClick={() => openNote(i)}
                                aria-label={`Open note ${note.name}`}
                                className={cn(
                                    "group flex h-full min-h-52 w-full cursor-pointer flex-col overflow-hidden border-2 text-left outline-none transition-all",
                                    "hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-0",
                                    NOTE_TONES[i % NOTE_TONES.length]
                                )}
                            >
                                <div className="flex items-center justify-between gap-2 border-b-2 px-4 py-2 text-xs font-bold">
                                    <span className="flex items-center gap-1.5">
                                        <StickyNote className="size-3.5" />
                                        {note.added}
                                    </span>
                                    <span className="border-2 px-1.5 py-0.5">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                </div>

                                <div className="flex flex-1 flex-col gap-2 p-4">
                                    <h3 className="font-heading text-xl leading-tight font-black">
                                        {note.name}
                                    </h3>
                                    <p className="line-clamp-4 text-sm opacity-80">
                                        {text || "Empty note"}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between border-t-2 px-4 py-2 text-xs font-bold">
                                    <span>{countWords(text)} words</span>
                                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </div>
                            </button>
                        </li>
                    )
                })}
            </ul>

            <Dialog.Root open={open} onOpenChange={setOpen}>
                <Dialog.Portal>
                    <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/70" />

                    <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 grid max-h-[92vh] w-[min(92vw,40rem)] -translate-x-1/2 -translate-y-1/2 grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden border-2 bg-card text-card-foreground outline-none">
                        <div className="flex items-center justify-between gap-3 border-b-2 bg-primary p-3 text-primary-foreground sm:p-4">
                            <div className="min-w-0">
                                <Dialog.Title className="font-heading text-lg font-black">
                                    {isNew ? "New note" : "Edit note"}
                                </Dialog.Title>
                                <Dialog.Description className="text-xs">
                                    Notes live inside your vault.
                                </Dialog.Description>
                            </div>
                            <Dialog.Close
                                aria-label="Close"
                                className="flex size-9 shrink-0 cursor-pointer items-center justify-center border-2 bg-card text-card-foreground outline-none hover:bg-destructive hover:text-destructive-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                            >
                                <X className="size-4" />
                            </Dialog.Close>
                        </div>

                        <div className="grid gap-4 overflow-y-auto p-4 sm:p-6">
                            <div className="grid gap-2">
                                <label htmlFor="note-title" className="text-sm font-bold">
                                    Title
                                </label>
                                <Input
                                    id="note-title"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="Name your note"
                                    autoComplete="off"
                                />
                            </div>

                            <div className="grid gap-2">
                                <label htmlFor="note-body" className="text-sm font-bold">
                                    Note
                                </label>
                                <textarea
                                    id="note-body"
                                    value={body}
                                    onChange={(e) => setBody(e.target.value)}
                                    placeholder="Start writing..."
                                    className="min-h-48 w-full resize-y border-2 bg-input p-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                                />
                                <p className="text-xs text-muted-foreground">
                                    {countWords(body)} words
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 p-3 sm:p-4">
                            {/* TODO: wire up delete + save */}
                            {isNew ? (
                                <span />
                            ) : (
                                <Button type="button" size="sm" variant="outline">
                                    <Trash2 />
                                    Delete
                                </Button>
                            )}
                            <Button type="button">
                                <Save />
                                Save note
                            </Button>
                        </div>
                    </Dialog.Popup>
                </Dialog.Portal>
            </Dialog.Root>
        </>
    )
}
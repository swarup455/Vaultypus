"use client"

import * as React from "react"
import { Dialog } from "@base-ui/react/dialog"
import {
    Check,
    Copy,
    Eye,
    EyeOff,
    Pencil,
    Plus,
    Save,
    Trash2,
    X,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

import type { Category, VaultFile } from "./vault-data"

const CHIP_TONES = [
    "bg-primary text-primary-foreground",
    "bg-accent text-accent-foreground",
    "bg-secondary text-secondary-foreground",
    "bg-destructive text-destructive-foreground",
]

const iconButtonClass =
    "flex size-10 shrink-0 cursor-pointer items-center justify-center border-l-2 outline-none transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"

function PasswordCard({
    item,
    index,
    onEdit,
}: {
    item: VaultFile
    index: number
    onEdit: () => void
}) {
    const [revealed, setRevealed] = React.useState(false)
    const [copied, setCopied] = React.useState(false)
    const secret = item.secret ?? ""

    async function copy() {
        try {
            await navigator.clipboard.writeText(secret)
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1500)
        } catch {
            // Clipboard can be blocked; nothing else to do in the UI.
        }
    }

    return (
        <div className="flex h-full flex-col overflow-hidden border-2 bg-card text-card-foreground">
            <div className="flex items-center gap-3 p-4">
                <span
                    className={cn(
                        "flex size-12 shrink-0 items-center justify-center border-2 font-heading text-xl font-black",
                        CHIP_TONES[index % CHIP_TONES.length]
                    )}
                >
                    {item.name.charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                    <h3 className="truncate font-heading text-lg leading-tight font-black">
                        {item.name}
                    </h3>
                    <p className="truncate text-sm text-muted-foreground">
                        {item.username ?? "No username"}
                    </p>
                </div>
            </div>

            <div className="mx-4 mb-4 flex items-center overflow-hidden border-2 bg-muted">
                <span
                    className="min-w-0 flex-1 truncate px-3 font-mono text-sm"
                    aria-label={revealed ? "Password" : "Hidden password"}
                >
                    {revealed ? secret : "••••••••••"}
                </span>
                <button
                    type="button"
                    onClick={() => setRevealed((v) => !v)}
                    aria-label={revealed ? "Hide password" : "Show password"}
                    aria-pressed={revealed}
                    className={iconButtonClass}
                >
                    {revealed ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
                <button
                    type="button"
                    onClick={copy}
                    aria-label="Copy password"
                    className={iconButtonClass}
                >
                    {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                </button>
            </div>

            <div className="mt-auto flex items-center justify-between gap-2 border-t-2 px-4 py-2 text-xs font-bold">
                <span>Updated {item.added.toLowerCase()}</span>
                <button
                    type="button"
                    onClick={onEdit}
                    className="flex cursor-pointer items-center gap-1 outline-none hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                    <Pencil className="size-3.5" />
                    Edit
                </button>
            </div>
        </div>
    )
}

export function PasswordsGrid({ category }: { category: Category }) {
    const items = category.files

    const [open, setOpen] = React.useState(false)
    // -1 means a brand new entry
    const [index, setIndex] = React.useState(-1)
    const [service, setService] = React.useState("")
    const [username, setUsername] = React.useState("")
    const [password, setPassword] = React.useState("")
    const [showPassword, setShowPassword] = React.useState(false)

    const isNew = index === -1

    function openEntry(i: number) {
        setIndex(i)
        setService(items[i]?.name ?? "")
        setUsername(items[i]?.username ?? "")
        setPassword(items[i]?.secret ?? "")
        setShowPassword(false)
        setOpen(true)
    }

    return (
        <>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <li>
                    <button
                        type="button"
                        onClick={() => openEntry(-1)}
                        className="group flex h-full min-h-44 w-full cursor-pointer flex-col items-center justify-center gap-3 border-2 border-dashed bg-card p-6 text-center outline-none transition-all hover:-translate-y-1 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-0"
                    >
                        <span className="flex size-14 items-center justify-center border-2 bg-primary text-primary-foreground transition-transform group-hover:rotate-90">
                            <Plus className="size-7" />
                        </span>
                        <span className="font-heading text-lg font-black">
                            Add password
                        </span>
                        <span className="text-xs text-muted-foreground">
                            Keep logins in one safe place
                        </span>
                    </button>
                </li>

                {items.map((item, i) => (
                    <li key={item.id}>
                        <PasswordCard item={item} index={i} onEdit={() => openEntry(i)} />
                    </li>
                ))}
            </ul>

            <Dialog.Root open={open} onOpenChange={setOpen}>
                <Dialog.Portal>
                    <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/70" />

                    <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 grid max-h-[92vh] w-[min(92vw,30rem)] -translate-x-1/2 -translate-y-1/2 grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden border-2 bg-card text-card-foreground outline-none">
                        <div className="flex items-center justify-between gap-3 border-b-2 bg-primary p-3 text-primary-foreground sm:p-4">
                            <div className="min-w-0">
                                <Dialog.Title className="font-heading text-lg font-black">
                                    {isNew ? "Add password" : "Edit password"}
                                </Dialog.Title>
                                <Dialog.Description className="text-xs">
                                    Saved inside your vault.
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
                                <label htmlFor="pw-service" className="text-sm font-bold">
                                    Service
                                </label>
                                <Input
                                    id="pw-service"
                                    value={service}
                                    onChange={(e) => setService(e.target.value)}
                                    placeholder="e.g. Netflix"
                                    autoComplete="off"
                                />
                            </div>

                            <div className="grid gap-2">
                                <label htmlFor="pw-username" className="text-sm font-bold">
                                    Username or email
                                </label>
                                <Input
                                    id="pw-username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="you@example.com"
                                    autoComplete="off"
                                />
                            </div>

                            <div className="grid gap-2">
                                <label htmlFor="pw-password" className="text-sm font-bold">
                                    Password
                                </label>
                                <div className="relative">
                                    <Input
                                        id="pw-password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        type={showPassword ? "text" : "password"}
                                        autoComplete="new-password"
                                        spellCheck={false}
                                        className="pr-12"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((v) => !v)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                        aria-pressed={showPassword}
                                        className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center border-l-2 outline-none hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="size-4" />
                                        ) : (
                                            <Eye className="size-4" />
                                        )}
                                    </button>
                                </div>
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
                                Save password
                            </Button>
                        </div>
                    </Dialog.Popup>
                </Dialog.Portal>
            </Dialog.Root>
        </>
    )
}
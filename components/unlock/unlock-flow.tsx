"use client"

import * as React from "react"
import {
    ArrowLeft,
    ArrowRight,
    Check,
    House,
    KeyRound,
    Lock,
    ShieldQuestion,
    Unlock,
} from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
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
import Link from "next/link"

const STEPS = [
    { label: "Vault", icon: Lock },
    { label: "Code", icon: KeyRound },
    { label: "Question", icon: ShieldQuestion },
] as const

const PLACEHOLDER_QUESTION = "What was the name of your first pet?"

function Stepper({ current }: { current: number }) {
    return (
        <ol className="flex items-center gap-2" aria-label="Unlock progress">
            {STEPS.map((step, i) => {
                const done = i < current
                const active = i === current
                return (
                    <React.Fragment key={step.label}>
                        <li
                            aria-current={active ? "step" : undefined}
                            className="flex items-center gap-2"
                        >
                            <span
                                className={cn(
                                    "flex size-8 items-center justify-center border-2 text-sm font-medium",
                                    active && "bg-primary text-primary-foreground shadow-sm",
                                    done && "bg-foreground text-background",
                                    !active && !done && "bg-card text-muted-foreground"
                                )}
                            >
                                {done ? <Check className="size-4" /> : i + 1}
                            </span>
                        </li>
                        {i < STEPS.length - 1 && (
                            <span aria-hidden className="h-0.5 flex-1 bg-border" />
                        )}
                    </React.Fragment>
                )
            })}
        </ol>
    )
}

function CodeInput({
    value,
    onChange,
}: {
    value: string[]
    onChange: (next: string[]) => void
}) {
    const refs = React.useRef<(HTMLInputElement | null)[]>([])

    function setDigit(index: number, raw: string) {
        const digit = raw.replace(/\D/g, "").slice(-1)
        const next = [...value]
        next[index] = digit
        onChange(next)
        if (digit && index < 5) refs.current[index + 1]?.focus()
    }

    function handleKeyDown(index: number, e: React.KeyboardEvent) {
        if (e.key === "Backspace" && !value[index] && index > 0) {
            refs.current[index - 1]?.focus()
        } else if (e.key === "ArrowLeft" && index > 0) {
            refs.current[index - 1]?.focus()
        } else if (e.key === "ArrowRight" && index < 5) {
            refs.current[index + 1]?.focus()
        }
    }

    function handlePaste(e: React.ClipboardEvent) {
        const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6)
        if (!text) return
        e.preventDefault()
        onChange(Array.from({ length: 6 }, (_, i) => text[i] ?? ""))
        refs.current[Math.min(text.length, 5)]?.focus()
    }

    return (
        <div
            role="group"
            aria-label="6-digit code"
            className="flex justify-between gap-2"
            onPaste={handlePaste}
        >
            {Array.from({ length: 6 }, (_, i) => (
                <input
                    key={i}
                    ref={(el) => {
                        refs.current[i] = el
                    }}
                    value={value[i] ?? ""}
                    onChange={(e) => setDigit(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    onFocus={(e) => e.target.select()}
                    inputMode="numeric"
                    autoComplete={i === 0 ? "one-time-code" : "off"}
                    maxLength={1}
                    aria-label={`Digit ${i + 1}`}
                    className="size-11 border-2 bg-input text-center font-heading text-xl text-foreground shadow-sm outline-none transition-shadow focus-visible:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:size-12"
                />
            ))}
        </div>
    )
}

export function UnlockFlow() {
    const [step, setStep] = React.useState(0)
    const [vaultId, setVaultId] = React.useState("")
    const [code, setCode] = React.useState<string[]>(Array(6).fill(""))
    const [answer, setAnswer] = React.useState("")

    const canContinue =
        (step === 0 && vaultId.trim().length > 0) ||
        (step === 1 && code.every(Boolean)) ||
        (step === 2 && answer.trim().length > 0)

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!canContinue) return
        if (step < 2) setStep(step + 1)
        // TODO: final unlock action goes here
    }

    return (
        <div className="grid w-full max-w-md gap-4">
            <Link
                href="/"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "w-fit")}
            >
                <House />
                Back to home
            </Link>
            <form onSubmit={handleSubmit} className="w-full max-w-md">
                <Card className="gap-6">
                    <CardHeader className="gap-4">
                        <Stepper current={step} />
                        <div className="grid gap-1">
                            <CardTitle className="text-2xl">
                                {step === 0 && "Open your vault"}
                                {step === 1 && "Enter your code"}
                                {step === 2 && "One last question"}
                            </CardTitle>
                            <CardDescription>
                                {step === 0 && "Enter the ID of the vault you want to unlock."}
                                {step === 1 && "Type the 6-digit code for this vault."}
                                {step === 2 && "Answer your security question to finish."}
                            </CardDescription>
                        </div>
                    </CardHeader>

                    <CardContent>
                        {step === 0 && (
                            <div className="grid gap-2">
                                <label htmlFor="vault-id" className="text-sm font-medium">
                                    Vault ID
                                </label>
                                <Input
                                    id="vault-id"
                                    value={vaultId}
                                    onChange={(e) => setVaultId(e.target.value)}
                                    placeholder="e.g. vault-7f3a92"
                                    autoComplete="off"
                                    autoFocus
                                />
                            </div>
                        )}

                        {step === 1 && <CodeInput value={code} onChange={setCode} />}

                        {step === 2 && (
                            <div className="grid gap-3">
                                <div className="flex items-start gap-3 border-2 bg-muted p-3 shadow-sm">
                                    <ShieldQuestion className="mt-0.5 size-5 shrink-0" />
                                    <p className="text-sm font-medium">{PLACEHOLDER_QUESTION}</p>
                                </div>
                                <label htmlFor="answer" className="text-sm font-medium">
                                    Your answer
                                </label>
                                <Input
                                    id="answer"
                                    value={answer}
                                    onChange={(e) => setAnswer(e.target.value)}
                                    autoComplete="off"
                                    autoFocus
                                />
                            </div>
                        )}
                    </CardContent>

                    <CardFooter
                        className={cn("gap-3", step === 0 ? "justify-end" : "justify-between")}
                    >
                        {step > 0 && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setStep(step - 1)}
                            >
                                <ArrowLeft />
                                Back
                            </Button>
                        )}
                        <Button type="submit" disabled={!canContinue}>
                            {step < 2 ? (
                                <>
                                    Continue
                                    <ArrowRight />
                                </>
                            ) : (
                                <>
                                    <Unlock />
                                    Unlock
                                </>
                            )}
                        </Button>
                    </CardFooter>
                </Card>
            </form>
        </div>
    )
}
import Link from "next/link"
import {
  ArrowRight,
  FolderLock,
  KeyRound,
  Lock,
  Plus,
  ShieldQuestion,
  Sparkles,
} from "lucide-react"

import { ThemeToggle } from "@/components/theme/theme-toggle"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

const STEPS = [
  {
    icon: Lock,
    title: "Vault ID",
    text: "Every vault has its own ID. Enter it to tell Vaultypus which vault you're opening.",
    color: "bg-primary text-primary-foreground",
  },
  {
    icon: KeyRound,
    title: "6-digit code",
    text: "Add the secret code for that vault. Without it, the door stays shut.",
    color: "bg-accent text-accent-foreground",
  },
  {
    icon: ShieldQuestion,
    title: "Security question",
    text: "Answer your personal question as a final check before the vault opens.",
    color: "bg-secondary text-secondary-foreground",
  },
]

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-5xl items-center justify-between p-4 sm:p-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-10 items-center justify-center border-2 bg-primary text-primary-foreground shadow-sm">
            <FolderLock className="size-5" />
          </span>
          <span className="font-heading text-2xl font-black tracking-tight">
            VAULTYPUS
          </span>
        </Link>
        <ThemeToggle />
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-4 pt-8 pb-16 sm:px-8 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <span className="inline-flex -rotate-2 items-center gap-2 border-2 bg-accent px-3 py-1 text-sm font-bold text-accent-foreground shadow-sm">
              <Sparkles className="size-4" />
              Private by design
            </span>

            <h1 className="font-heading text-5xl leading-[1.05] font-black tracking-tight sm:text-6xl">
              Your files.
              <br />
              <span className="inline-block border-2 bg-primary px-3 text-primary-foreground shadow-md">
                Your vault.
              </span>
            </h1>

            <p className="max-w-lg text-lg text-muted-foreground">
              Vaultypus is a private space for your personal files. Each vault
              sits behind a three-step unlock, so only someone who knows the
              ID, the code and the answer gets in.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/unlock"
                className={cn(buttonVariants({ size: "lg" }), "sm:w-auto")}
              >
                Open Vault
                <ArrowRight />
              </Link>
              <Button size="lg" variant="outline">
                <Plus />
                Create demo vault
              </Button>
            </div>
          </div>

          {/* Hero card */}
          <Card className="rotate-1 gap-0 border-2 shadow-xl">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl">Your private vault.</CardTitle>
              <CardDescription>
                Securely manage your personal files.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {["tax-documents.pdf", "passport-scan.png", "recovery-keys.txt"].map(
                (name) => (
                  <div
                    key={name}
                    className="flex items-center gap-3 border-2 bg-muted p-3 shadow-xs"
                  >
                    <Lock className="size-4 shrink-0" />
                    <span className="truncate text-sm font-medium">{name}</span>
                  </div>
                )
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-8">
        <div className="mb-8 space-y-2">
          <h2 className="font-heading text-3xl font-black">How unlocking works</h2>
          <p className="text-muted-foreground">
            Three quick steps stand between your vault and everyone else.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <Card key={step.title} className="gap-4 shadow-md">
              <CardHeader className="gap-3">
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "flex size-12 items-center justify-center border-2 shadow-sm",
                      step.color
                    )}
                  >
                    <step.icon className="size-6" />
                  </span>
                  <span className="font-heading text-4xl font-black text-muted-foreground">
                    0{i + 1}
                  </span>
                </div>
                <CardTitle className="text-xl">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{step.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-2 bg-primary p-6 text-primary-foreground shadow-lg sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-heading text-2xl font-black">
              Ready to lock things down?
            </h2>
            <p className="text-sm">Open an existing vault or try a demo one.</p>
          </div>
          <Link
            href="/unlock"
            className={cn(buttonVariants({ variant: "secondary" }))}
          >
            Open Vault
            <ArrowRight />
          </Link>
        </div>
      </section>
    </main>
  )
}
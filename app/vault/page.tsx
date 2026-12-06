import Link from "next/link"
import { FolderLock, Lock, Settings } from "lucide-react"

import { ThemeToggle } from "@/components/theme/theme-toggle"
import { VaultDashboard } from "@/components/vault/vault-dashboard"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function VaultPage() {
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-5xl items-center justify-between gap-3 p-4 sm:p-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-10 items-center justify-center border-2 bg-primary text-primary-foreground shadow-sm">
            <FolderLock className="size-5" />
          </span>
          <span className="font-heading text-2xl font-black tracking-tight">
            VAULTYPUS
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden border-2 bg-card px-3 py-1.5 text-sm font-bold shadow-xs sm:inline-flex">
            vault-7f3a92
          </span>
          <Link
            href="/vault/settings"
            aria-label="Settings"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            <Settings />
            <span className="hidden sm:inline">Settings</span>
          </Link>
          <Link
            href="/unlock"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            <Lock />
           <span className="hidden sm:inline">Lock vault</span>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 pb-16 sm:px-8">
        <VaultDashboard />
      </div>
    </main>
  )
}
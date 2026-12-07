import Link from "next/link"
import { FolderLock, Lock, Settings } from "lucide-react"

import { VaultDashboard } from "@/components/vault/vault-dashboard"

// Shared by every header button so they all match.
// Mobile: 36px icon-only square. Desktop (sm+): 40px tall with label.
const headerButton =
  "inline-flex size-9 items-center justify-center gap-2 border-2 text-sm font-bold outline-none transition-all hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-0.5 sm:h-10 sm:w-auto sm:px-4 [&_svg]:size-4"

export default function VaultPage() {
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-5xl items-center justify-between gap-2 p-3 sm:gap-3 sm:p-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center border-2 bg-primary text-primary-foreground sm:size-10">
            <FolderLock className="size-4 sm:size-5" />
          </span>
          <span className="font-heading text-xl font-black tracking-tight sm:text-2xl">
            VAULTYPUS
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="h-9 sm:h-10 flex justify-center items-center border-2 bg-secondary px-4 text-sm font-bold text-secondary-foreground sm:inline-flex">
            vault-7f3a92
          </span>

          <Link
            href="/vault/settings"
            aria-label="Settings"
            className={`${headerButton} bg-accent text-accent-foreground`}
          >
            <Settings />
            <span className="hidden sm:inline">Settings</span>
          </Link>

          <Link
            href="/unlock"
            aria-label="Lock vault"
            className={`${headerButton} bg-primary text-primary-foreground`}
          >
            <Lock />
            <span className="hidden sm:inline">Lock vault</span>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 pb-16 sm:px-8">
        <VaultDashboard />
      </div>
    </main>
  )
}
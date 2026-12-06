import Link from "next/link"
import { ArrowLeft, Cloud, FolderLock, Image as ImageIcon } from "lucide-react"

import { ProviderCard } from "@/components/settings/provider-card"
import { ThemeToggle } from "@/components/theme/theme-toggle"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function SettingsPage() {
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
        <ThemeToggle />
      </header>

      <div className="mx-auto grid max-w-3xl gap-8 px-4 pb-16 sm:px-8">
        <div className="grid gap-4">
          <Link
            href="/vault"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "w-fit"
            )}
          >
            <ArrowLeft />
            Back to vault
          </Link>

          <div className="grid gap-1">
            <h1 className="font-heading text-4xl font-black">Settings</h1>
            <p className="text-muted-foreground">
              Add the API keys Vaultypus uses to store and deliver your files.
            </p>
          </div>
        </div>

        <ProviderCard
          name="ImageKit"
          description="Image and video storage with a fast delivery URL."
          icon={<ImageIcon className="size-6" />}
          tone="bg-primary text-primary-foreground"
          fields={[
            {
              id: "imagekit-url-endpoint",
              label: "URL endpoint",
              placeholder: "https://ik.imagekit.io/your_id",
            },
            {
              id: "imagekit-public-key",
              label: "Public key",
              placeholder: "public_xxxxxxxxxxxx",
            },
            {
              id: "imagekit-private-key",
              label: "Private key",
              placeholder: "private_xxxxxxxxxxxx",
              hint: "Keep this secret. Never share it or put it in your code.",
              secret: true,
            },
          ]}
        />

        <ProviderCard
          name="Cloudinary"
          description="Upload, store and transform images, videos and documents."
          icon={<Cloud className="size-6" />}
          tone="bg-accent text-accent-foreground"
          fields={[
            {
              id: "cloudinary-cloud-name",
              label: "Cloud name",
              placeholder: "your-cloud-name",
            },
            {
              id: "cloudinary-api-key",
              label: "API key",
              placeholder: "123456789012345",
            },
            {
              id: "cloudinary-api-secret",
              label: "API secret",
              placeholder: "xxxxxxxxxxxxxxxxxxxx",
              hint: "Keep this secret. Never share it or put it in your code.",
              secret: true,
            },
          ]}
        />
      </div>
    </main>
  )
}
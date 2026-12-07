"use client"

import * as React from "react"
import { Tabs } from "@base-ui/react/tabs"
import { ArrowRight, HardDrive, House, Upload } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

import { FileList } from "./file-list"
import { ImageGrid } from "./image-grid"
import { NotesGrid } from "./notes-grid"
import { StorageProgress } from "./storage-progress"
import { UploadZone } from "./upload-zone"
import {
  CATEGORIES,
  TOTAL_CAPACITY_MB,
  formatSize,
  percentOfCapacity,
  sumMb,
  type Category,
} from "./vault-data"
import { PasswordsGrid } from "./password-grid"

const tabClass = cn(
  "flex shrink-0 cursor-pointer items-center gap-2 border-2 bg-card px-4 py-2 text-sm font-bold shadow-sm outline-none transition-all",
  "hover:bg-muted",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  "aria-selected:translate-x-0.5 aria-selected:translate-y-0.5 aria-selected:bg-primary aria-selected:text-primary-foreground aria-selected:shadow-none"
)

const panelClass =
  "grid gap-6 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"

function fillClass(tone: string) {
  // "bg-primary text-primary-foreground" -> "bg-primary"
  return tone.split(" ").find((c) => c.startsWith("bg-")) ?? "bg-primary"
}

function CategoryIcon({
  category,
  className,
}: {
  category: Category
  className?: string
}) {
  const Icon = category.icon
  return (
    <span
      className={cn(
        "flex size-12 shrink-0 items-center justify-center border-2 shadow-sm",
        category.tone,
        className
      )}
    >
      <Icon className="size-6" />
    </span>
  )
}

function TotalStorageCard() {
  const used = CATEGORIES.reduce((sum, c) => sum + sumMb(c.files), 0)
  const files = CATEGORIES.reduce((sum, c) => sum + c.files.length, 0)
  const percent = Math.round(percentOfCapacity(used))

  return (
    <Card className="gap-5 shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3">
          <span className="flex size-12 items-center justify-center border-2 bg-foreground text-background shadow-sm">
            <HardDrive className="size-6" />
          </span>
          <div className="grid gap-0.5">
            <CardTitle className="text-xl">Vault storage</CardTitle>
            <CardDescription>
              {files} files &middot; {formatSize(used)} of{" "}
              {formatSize(TOTAL_CAPACITY_MB)} used
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="grid gap-3">
        {/* One segment per file type, so you can see what fills the vault */}
        <div
          role="img"
          aria-label={`${percent}% of vault storage used`}
          className="flex h-8 w-full overflow-hidden border-2 bg-card shadow-xs"
        >
          {CATEGORIES.map((c) => (
            <div
              key={c.key}
              style={{ width: `${percentOfCapacity(sumMb(c.files))}%` }}
              className={cn(
                "h-full border-r-2 transition-[width] duration-500 motion-reduce:transition-none",
                fillClass(c.tone)
              )}
            />
          ))}
        </div>

        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {CATEGORIES.map((c) => (
            <li key={c.key} className="flex items-center gap-2">
              <span className={cn("size-3.5 border-2", fillClass(c.tone))} />
              <span className="font-bold">{c.label}</span>
              <span className="text-muted-foreground">
                {formatSize(sumMb(c.files))}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

function OverviewCard({
  category,
  onOpen,
}: {
  category: Category
  onOpen: () => void
}) {
  const used = sumMb(category.files)

  return (
    <Card className="gap-4 shadow-md">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <CategoryIcon category={category} />
          <div className="text-right">
            <p className="font-heading text-4xl leading-none font-black">
              {category.files.length}
            </p>
            <p className="text-xs text-muted-foreground">
              {category.files.length === 1 ? "file" : "files"}
            </p>
          </div>
        </div>
        <CardTitle className="pt-2 text-xl">{category.label}</CardTitle>
        <CardDescription>{formatSize(used)} used</CardDescription>
      </CardHeader>

      <CardContent className="grid gap-4">
        <StorageProgress
          value={percentOfCapacity(used)}
          label={`${category.label} storage`}
          fillClassName={fillClass(category.tone)}
        />
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={onOpen}
        >
          Open {category.label.toLowerCase()}
          <ArrowRight />
        </Button>
      </CardContent>
    </Card>
  )
}

function CategorySummary({ category }: { category: Category }) {
  const used = sumMb(category.files)
  const percent = percentOfCapacity(used)

  return (
    <Card className="gap-4 shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-4">
          <CategoryIcon category={category} className="size-14" />
          <div className="grid min-w-0 flex-1 gap-0.5">
            <CardTitle className="text-2xl">{category.label}</CardTitle>
            <CardDescription>
              {category.files.length}{" "}
              {category.files.length === 1 ? "file" : "files"} &middot;{" "}
              {formatSize(used)} used
            </CardDescription>
          </div>
          <p className="font-heading text-3xl font-black">
            {Math.round(percent)}%
          </p>
        </div>
      </CardHeader>
      <CardContent className="grid gap-2">
        <StorageProgress
          value={percent}
          label={`${category.label} storage`}
          fillClassName={fillClass(category.tone)}
        />
        <p className="text-xs text-muted-foreground">
          Share of your {formatSize(TOTAL_CAPACITY_MB)} vault
        </p>
      </CardContent>
    </Card>
  )
}

export function VaultDashboard() {
  const [tab, setTab] = React.useState("home")

  return (
    <Tabs.Root
      value={tab}
      onValueChange={(value) => setTab(String(value))}
      className="grid gap-6"
    >
      <Tabs.List
        aria-label="Vault sections"
        className="no-scrollbar flex gap-3 overflow-x-auto pr-2 pb-2"
      >
        <Tabs.Tab value="home" className={tabClass}>
          <House className="size-4" />
          Home
        </Tabs.Tab>

        {CATEGORIES.map((c) => (
          <Tabs.Tab key={c.key} value={c.key} className={tabClass}>
            <c.icon className="size-4" />
            {c.label}
            <span className="border-2 bg-background px-1.5 text-xs text-foreground">
              {c.files.length}
            </span>
          </Tabs.Tab>
        ))}

        <Tabs.Tab value="upload" className={tabClass}>
          <Upload className="size-4" />
          Upload
        </Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="home" className={panelClass}>
        <TotalStorageCard />
        <div className="grid gap-6 md:grid-cols-3">
          {CATEGORIES.map((c) => (
            <OverviewCard key={c.key} category={c} onOpen={() => setTab(c.key)} />
          ))}
        </div>
      </Tabs.Panel>

      {CATEGORIES.map((c) => (
        <Tabs.Panel key={c.key} value={c.key} className={panelClass}>
          {c.key === "images" ? (
            <ImageGrid category={c} onUploadClick={() => setTab("upload")} />
          ) : c.key === "notes" ? (
            <NotesGrid category={c} />
          ) : c.key === "passwords" ? (
            <PasswordsGrid category={c} />
          ) : (
            <FileList category={c} onUploadClick={() => setTab("upload")} />
          )}
          <CategorySummary category={c} />
        </Tabs.Panel>
      ))}

      <Tabs.Panel value="upload" className={panelClass}>
        <UploadZone />
      </Tabs.Panel>
    </Tabs.Root>
  )
}
import {
  FileText,
  Film,
  ImageIcon,
  KeyRound,
  Music,
  StickyNote,
  type LucideIcon,
} from "lucide-react"

export type FileKind =
  | "images"
  | "videos"
  | "audio"
  | "docs"
  | "notes"
  | "passwords"

export type VaultFile = {
  id: string
  name: string
  sizeMb: number
  added: string
  /** Image URL (ImageKit / Cloudinary). Placeholder tile is shown when missing. */
  src?: string
  /** Note text (used by the Notes tab) */
  body?: string
  /** Login name for the Passwords tab */
  username?: string
  /** Demo value only. Real passwords must be encrypted and kept on the server. */
  secret?: string
}

export type Category = {
  key: FileKind
  label: string
  singular: string
  icon: LucideIcon
  /** Background + text classes, token-based so they follow the theme */
  tone: string
  files: VaultFile[]
}

/** Total vault capacity in MB (3 GB). Placeholder value. */
export const TOTAL_CAPACITY_MB = 3072

export const CATEGORIES: Category[] = [
  {
    key: "images",
    label: "Images",
    singular: "image",
    icon: ImageIcon,
    tone: "bg-primary text-primary-foreground",
    files: [
      { id: "i1", name: "passport-scan.png", sizeMb: 48, added: "Today" },
      { id: "i2", name: "driving-licence-front.jpg", sizeMb: 36, added: "Today" },
      { id: "i3", name: "family-trip-2025.jpg", sizeMb: 72, added: "Yesterday" },
      { id: "i4", name: "whiteboard-notes.png", sizeMb: 54, added: "3 days ago" },
      { id: "i5", name: "house-keys-backup.jpg", sizeMb: 88, added: "Last week" },
      { id: "i6", name: "receipt-laptop.png", sizeMb: 40, added: "Last month" },
    ],
  },
  {
    key: "videos",
    label: "Videos",
    singular: "video",
    icon: Film,
    tone: "bg-accent text-accent-foreground",
    files: [
      { id: "v1", name: "birthday-party.mp4", sizeMb: 640, added: "Yesterday" },
      { id: "v2", name: "apartment-walkthrough.mov", sizeMb: 520, added: "Last week" },
      { id: "v3", name: "recovery-instructions.mp4", sizeMb: 310, added: "Last month" },
    ],
  },
  {
    key: "audio",
    label: "Audio",
    singular: "audio file",
    icon: Music,
    tone: "bg-destructive text-destructive-foreground",
    files: [
      { id: "a1", name: "voice-memo-passwords-hint.m4a", sizeMb: 12, added: "Today" },
      { id: "a2", name: "grandma-birthday-song.mp3", sizeMb: 48, added: "Last week" },
      { id: "a3", name: "meeting-recording.wav", sizeMb: 96, added: "Last week" },
      { id: "a4", name: "podcast-episode-12.mp3", sizeMb: 74, added: "Last month" },
    ],
  },
  {
    key: "docs",
    label: "Docs",
    singular: "document",
    icon: FileText,
    tone: "bg-secondary text-secondary-foreground",
    files: [
      { id: "d1", name: "tax-documents-2025.pdf", sizeMb: 96, added: "Today" },
      { id: "d2", name: "rental-agreement.pdf", sizeMb: 64, added: "2 days ago" },
      { id: "d3", name: "insurance-policy.docx", sizeMb: 128, added: "Last week" },
      { id: "d4", name: "recovery-keys.txt", sizeMb: 42, added: "Last week" },
      { id: "d5", name: "resume-final.pdf", sizeMb: 210, added: "Last month" },
    ],
  },
  {
    key: "notes",
    label: "Notes",
    singular: "note",
    icon: StickyNote,
    tone: "bg-muted text-foreground",
    files: [
      { id: "n1", name: "wifi-and-router-setup", sizeMb: 0.02, added: "Today", body: "Router admin page is at 192.168.1.1. Guest network stays off at night. Restart the router before calling support, and keep the ISP account number handy." },
      { id: "n2", name: "emergency-contacts", sizeMb: 0.01, added: "2 days ago", body: "Mom, Dad and Aarav first. Family doctor next. Keep the insurance helpline and the nearest hospital number saved offline too." },
      { id: "n3", name: "book-ideas", sizeMb: 0.08, added: "Last week", body: "A thriller set inside a bank vault. A detective who only works at night. A cookbook organised by mood instead of cuisine." },
      { id: "n4", name: "moving-checklist", sizeMb: 0.03, added: "Last month", body: "Book movers two weeks ahead. Transfer electricity and internet. Pack documents last and carry them personally. Forward mail for three months." },
    ],
  },
  {
    key: "passwords",
    label: "Passwords",
    singular: "password",
    icon: KeyRound,
    tone: "bg-foreground text-background",
    files: [
      { id: "p1", name: "Google account", sizeMb: 0.01, added: "Today", username: "you@example.com", secret: "demo-password-1" },
      { id: "p2", name: "Netflix", sizeMb: 0.01, added: "Yesterday", username: "family@example.com", secret: "demo-password-2" },
      { id: "p3", name: "Bank portal", sizeMb: 0.01, added: "Last week", username: "user-48213", secret: "demo-password-3" },
      { id: "p4", name: "GitHub", sizeMb: 0.01, added: "Last month", username: "your-handle", secret: "demo-password-4" },
    ],
  },
]

export function sumMb(files: VaultFile[]) {
  return files.reduce((total, file) => total + file.sizeMb, 0)
}

export function formatSize(mb: number) {
  if (mb >= 1024) return `${(mb / 1024).toFixed(1)} GB`
  if (mb >= 1) return `${Math.round(mb)} MB`
  return `${Math.max(1, Math.round(mb * 1024))} KB`
}

export function formatBytes(bytes: number) {
  return formatSize(bytes / (1024 * 1024))
}

/** Share of the whole vault capacity, clamped to 0-100 */
export function percentOfCapacity(mb: number) {
  return Math.min(100, Math.max(0, (mb / TOTAL_CAPACITY_MB) * 100))
}
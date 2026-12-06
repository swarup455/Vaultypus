import type { Metadata } from "next"
import { Archivo_Black, Space_Grotesk } from "next/font/google"
import { ThemeProvider } from "@/components/theme/theme-provider"
import "./globals.css"

const headingFont = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
})

const bodyFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
})

export const metadata: Metadata = {
  title: "Vaultypus",
  description: "Your private digital vault.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${headingFont.variable} ${bodyFont.variable}`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
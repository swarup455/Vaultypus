"use client"

import { useEffect, useState } from "react"
import { useTheme } from "@wrksz/themes/client"
import { Sun, Moon } from "lucide-react"

export function ThemeToggle() {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return (
            <button
                aria-label="Change theme"
                className="border-2 border-border p-3 shadow-md"
            >
                <Sun size={20} />
            </button>
        )
    }

    const isDark = theme === "dark"

    return (
        <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Toggle theme"
            className="
        flex items-center justify-center
        border-2 border-border
        bg-card text-card-foreground
        p-3 shadow-md
        hover:translate-x-1 hover:translate-y-1
        hover:shadow-none
        transition-all
      "
        >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
    )
}

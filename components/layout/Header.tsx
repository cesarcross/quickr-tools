import Link from "next/link"
import { ThemeToggle } from "@/components/layout/ThemeToggle"

export function Header() {
  return (
    <header className="border-border bg-background/80 sticky top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="text-foreground focus-visible:ring-ring rounded-md text-lg font-semibold tracking-tight transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none"
        >
          Quickr Tools
        </Link>
        <div className="flex items-center gap-3">
          <p className="text-muted-foreground hidden text-sm sm:block">
            Fast tools. Private by default.
          </p>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

import Link from "next/link"
import { cn } from "@/lib/utils"
import { ArrowLeft } from "lucide-react"
import type { ReactNode } from "react"

interface ToolLayoutProps {
  title: string
  description: string
  children: ReactNode
  /** Wider content area for tools like gradient builder */
  wide?: boolean
}

export function ToolLayout({
  title,
  description,
  children,
  wide = false,
}: ToolLayoutProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full flex-1 px-4 py-8 sm:px-6",
        wide ? "max-w-6xl" : "max-w-4xl",
      )}
    >
      <Link
        href="/"
        className="text-muted-foreground hover:text-foreground focus-visible:ring-ring mb-8 inline-flex items-center gap-2 text-sm transition-colors focus-visible:rounded focus-visible:ring-2 focus-visible:outline-none"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to tools
      </Link>
      <div className="mb-8">
        <h1 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="text-muted-foreground mt-2 max-w-2xl text-lg">
          {description}
        </p>
      </div>
      <div className="space-y-6">{children}</div>
    </div>
  )
}

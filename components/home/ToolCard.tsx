import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { categoryLabels, type Tool } from "@/lib/tools-config"
import { cn } from "@/lib/utils"

interface ToolCardProps {
  tool: Tool
}

export function ToolCard({ tool }: ToolCardProps) {
  const Icon = tool.icon
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className={cn(
        "group focus-visible:ring-ring block rounded-xl focus-visible:ring-2 focus-visible:outline-none",
      )}
    >
      <Card
        className={cn(
          "border-border bg-card h-full transition-transform duration-200",
          "hover:border-accent-blue/50 hover:shadow-accent-blue/10 group-hover:scale-[1.02]",
          "group-hover:shadow-md",
        )}
      >
        <CardHeader className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="bg-muted text-foreground flex size-10 items-center justify-center rounded-lg">
              <Icon className="size-5" aria-hidden />
            </div>
            <Badge variant="secondary" className="shrink-0 text-xs font-normal">
              {categoryLabels[tool.category]}
            </Badge>
          </div>
          <CardTitle className="text-lg leading-tight">{tool.name}</CardTitle>
          <CardDescription className="text-muted-foreground line-clamp-2 text-sm">
            {tool.description}
          </CardDescription>
        </CardHeader>
      </Card>
    </Link>
  )
}

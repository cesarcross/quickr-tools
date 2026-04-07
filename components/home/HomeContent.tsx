"use client"

import { ToolCard } from "@/components/home/ToolCard"
import { Button } from "@/components/ui/button"
import { type FilterKey, homeFilters, tools } from "@/lib/tools-config"
import { AnimatePresence, motion } from "framer-motion"
import { useMemo, useState } from "react"

export function HomeContent() {
  const [filter, setFilter] = useState<FilterKey>("all")

  const filtered = useMemo(() => {
    if (filter === "all") return tools
    return tools.filter((t) => t.category === filter)
  }, [filter])

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-12 max-w-2xl">
        <h1 className="text-foreground text-4xl font-bold tracking-tight sm:text-5xl">
          Handy tools that respect your time
        </h1>
        <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
          Convert files, check text, plan tips, and more — free, private, and quick. No
          account needed.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {homeFilters.map(({ key, label }) => {
          const isActive = filter === key
          return (
            <Button
              key={key}
              type="button"
              size="sm"
              variant={isActive ? "default" : "outline"}
              className={
                isActive
                  ? "bg-accent-blue text-white hover:bg-accent-blue-hover border-transparent"
                  : "border-border"
              }
              onClick={() => setFilter(key)}
            >
              {label}
            </Button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((tool) => (
            <motion.div
              key={tool.slug}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
            >
              <ToolCard tool={tool} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

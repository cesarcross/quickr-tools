import { ToolGrid } from "@/components/home/ToolGrid"

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-12 max-w-2xl">
        <h1 className="text-foreground text-4xl font-bold tracking-tight sm:text-5xl">
          Developer tools that respect your time
        </h1>
        <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
          Encode, convert, preview, and share — in your browser. No sign-up, no
          tracking, built for speed.
        </p>
      </div>
      <ToolGrid />
    </div>
  )
}

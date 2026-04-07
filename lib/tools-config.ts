import type { LucideIcon } from "lucide-react"
import {
  Braces,
  DollarSign,
  FileText,
  Files,
  ImageIcon,
  Layers,
  Link2,
  Palette,
  Percent,
  QrCode,
  Regex,
  Scissors,
  Sparkles,
  Type,
} from "lucide-react"

export type ToolCategory = "url" | "pdf" | "image" | "dev" | "finance" | "text"

export interface Tool {
  slug: string
  name: string
  description: string
  icon: LucideIcon
  category: ToolCategory
  isNew?: boolean
}

export const tools: Tool[] = [
  {
    slug: "url-shortener",
    name: "URL Shortener",
    description: "Turn long links into short ones you can share easily",
    icon: Link2,
    category: "url",
  },
  {
    slug: "qr-generator",
    name: "QR Code Generator",
    description: "Make a QR code for a link or any short text",
    icon: QrCode,
    category: "url",
  },
  {
    slug: "pdf-tools",
    name: "PDF Merger & Compress",
    description: "Join PDFs together or try for a smaller file",
    icon: Files,
    category: "pdf",
  },
  {
    slug: "extract-pdf",
    name: "Extract PDF Page",
    description: "Save just one page from a PDF as a new file",
    icon: Scissors,
    category: "pdf",
  },
  {
    slug: "image-converter",
    name: "Image Converter",
    description: "Change format or size for photos and graphics",
    icon: ImageIcon,
    category: "image",
  },
  {
    slug: "remove-background",
    name: "Remove Background",
    description: "Automatically cut out the background from a photo",
    icon: Sparkles,
    category: "image",
    isNew: true,
  },
  {
    slug: "color-palette",
    name: "Color Palette",
    description: "Build matching color sets from one starting color",
    icon: Palette,
    category: "image",
  },
  {
    slug: "gradient-generator",
    name: "Gradient Generator",
    description: "Design smooth color blends and copy the style for your project",
    icon: Layers,
    category: "image",
  },
  {
    slug: "json-formatter",
    name: "JSON Formatter",
    description: "Clean up messy data and check that it’s valid",
    icon: Braces,
    category: "dev",
  },
  {
    slug: "markdown-preview",
    name: "Markdown Preview",
    description: "Write with simple formatting and see a preview beside it",
    icon: FileText,
    category: "dev",
  },
  {
    slug: "regex-tester",
    name: "Regex Tester",
    description: "Search text with patterns and see what matches",
    icon: Regex,
    category: "dev",
  },
  {
    slug: "tip-calculator",
    name: "Tip Calculator",
    description: "Split the bill and tip fairly between people",
    icon: DollarSign,
    category: "finance",
  },
  {
    slug: "compound-interest",
    name: "Compound Interest",
    description: "See how savings could grow over time with a simple chart",
    icon: Percent,
    category: "finance",
  },
  {
    slug: "word-counter",
    name: "Word Counter",
    description: "Count words, characters, and rough reading time",
    icon: Type,
    category: "text",
  },
]

export const categoryLabels: Record<ToolCategory, string> = {
  url: "Links & QR",
  pdf: "PDF",
  image: "Images",
  dev: "Dev tools",
  finance: "Finance",
  text: "Text",
}

export type FilterKey = "all" | ToolCategory

export const homeFilters: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "url", label: "Links & QR" },
  { key: "pdf", label: "PDF" },
  { key: "image", label: "Images" },
  { key: "dev", label: "Dev tools" },
  { key: "finance", label: "Finance" },
  { key: "text", label: "Text" },
]

import type { LucideIcon } from "lucide-react"
import {
  Braces,
  FileText,
  ImageIcon,
  Link2,
  Palette,
  QrCode,
  Files,
} from "lucide-react"

export type ToolCategory = "file" | "text" | "image" | "web" | "dev"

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
    description: "Shorten any link instantly with click tracking",
    icon: Link2,
    category: "web",
  },
  {
    slug: "pdf-tools",
    name: "PDF Tools",
    description: "Merge and optimize PDFs in the browser",
    icon: Files,
    category: "file",
  },
  {
    slug: "image-converter",
    name: "Image Converter",
    description: "Convert and resize PNG, JPG, WebP, and AVIF",
    icon: ImageIcon,
    category: "image",
  },
  {
    slug: "markdown-preview",
    name: "Markdown Preview",
    description: "Write Markdown with live HTML preview",
    icon: FileText,
    category: "text",
  },
  {
    slug: "json-formatter",
    name: "JSON Formatter",
    description: "Validate, format, and minify JSON",
    icon: Braces,
    category: "dev",
  },
  {
    slug: "color-palette",
    name: "Color Palette",
    description: "Generate harmonious palettes from any color",
    icon: Palette,
    category: "dev",
  },
  {
    slug: "qr-generator",
    name: "QR Generator",
    description: "Create QR codes as PNG for URLs or text",
    icon: QrCode,
    category: "web",
  },
]

export const categoryLabels: Record<ToolCategory, string> = {
  file: "File",
  text: "Text",
  image: "Image",
  web: "Web",
  dev: "Dev",
}

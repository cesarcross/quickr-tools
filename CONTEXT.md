# context.md — Quickr Tools

> Documentação de referência para o Cursor / Claude Code.
> Leia este arquivo inteiro antes de gerar qualquer código.

---

## Visão geral do projeto

**Quickr Tools** é um web app de ferramentas utilitárias para diversos públicos (trabalho, estudo, dia a dia).
O objetivo é ter um produto real, com deploy público, que sirva como peça de portfólio senior-level.

- Visual: dark mode first, clean, tipografia forte, microinterações
- Público: devs, designers, qualquer pessoa que precise de uma ferramenta rápida no browser
- Referências de qualidade: ray.so, transform.tools, tinypng.com

---

## Stack técnica

| Camada | Tecnologia | Motivo |
|---|---|---|
| Framework | Next.js 15 (App Router) | SSR, Server Actions, file-based routing |
| Linguagem | TypeScript (strict) | Segurança de tipos em todo o projeto |
| Estilo | TailwindCSS v4 + shadcn/ui | Velocidade + componentes acessíveis |
| Backend (só URL Shortener) | Supabase | DB + Auth prontos, free tier generoso |
| Deploy | Vercel | Zero config com Next.js |
| Package manager | pnpm (monorepo) | Performance + workspaces |
| Linting | ESLint + Prettier | Padrão de projeto profissional |

---

## Estrutura de pastas (monorepo)

```
quickr-tools/
├── apps/
│   └── web/                          # Next.js app principal
│       ├── app/
│       │   ├── layout.tsx            # Root layout com tema e fontes
│       │   ├── page.tsx              # Home com menu de ferramentas
│       │   ├── tools/
│       │   │   ├── url-shortener/
│       │   │   │   └── page.tsx
│       │   │   ├── pdf-tools/
│       │   │   │   └── page.tsx
│       │   │   ├── image-converter/
│       │   │   │   └── page.tsx
│       │   │   ├── markdown-preview/
│       │   │   │   └── page.tsx
│       │   │   ├── json-formatter/
│       │   │   │   └── page.tsx
│       │   │   ├── color-palette/
│       │   │   │   └── page.tsx
│       │   │   └── qr-generator/
│       │   │       └── page.tsx
│       │   └── api/
│       │       └── shorten/
│       │           └── route.ts      # POST /api/shorten
│       │       └── [slug]/
│       │           └── route.ts      # GET /api/[slug] → redirect
│       ├── components/
│       │   ├── layout/
│       │   │   ├── Header.tsx
│       │   │   ├── Footer.tsx
│       │   │   └── ToolLayout.tsx    # Wrapper padrão para cada tool
│       │   ├── home/
│       │   │   ├── ToolCard.tsx      # Card clicável na home
│       │   │   └── ToolGrid.tsx      # Grid responsivo de cards
│       │   └── tools/
│       │       ├── url-shortener/
│       │       │   ├── ShortenForm.tsx
│       │       │   └── ResultCard.tsx
│       │       ├── pdf-tools/
│       │       │   └── PdfDropzone.tsx
│       │       ├── image-converter/
│       │       │   └── ImageDropzone.tsx
│       │       ├── markdown-preview/
│       │       │   └── MarkdownEditor.tsx
│       │       ├── json-formatter/
│       │       │   └── JsonEditor.tsx
│       │       ├── color-palette/
│       │       │   └── PaletteGenerator.tsx
│       │       └── qr-generator/
│       │           └── QrForm.tsx
│       ├── lib/
│       │   ├── supabase/
│       │   │   ├── client.ts         # Supabase browser client
│       │   │   └── server.ts         # Supabase server client (Server Actions)
│       │   ├── utils.ts              # cn(), formatBytes(), etc.
│       │   └── tools-config.ts       # Metadados de cada tool (nome, ícone, path)
│       ├── hooks/
│       │   └── useCopyToClipboard.ts
│       ├── types/
│       │   └── index.ts
│       └── public/
│           └── og-image.png
├── packages/
│   └── ui/                           # (opcional) componentes compartilhados futuros
├── .env.local.example
├── pnpm-workspace.yaml
└── turbo.json                        # (opcional) Turborepo para builds paralelos
```

---

## Ferramentas — escopo detalhado

### 1. URL Shortener
- Input: URL longa
- Output: slug curto (ex: `quickr-tools.vercel.app/go/abc123`)
- Backend: Supabase tabela `links` (id, slug, original_url, created_at, clicks)
- Server Action: valida URL, gera slug único (nanoid 6 chars), salva no Supabase
- Redirect: `app/[slug]/page.tsx` com `redirect()` do Next.js
- Extras: contador de cliques, botão de copiar, QR do link encurtado

**Schema Supabase:**
```sql
create table links (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  original_url text not null,
  clicks integer default 0,
  created_at timestamp with time zone default now()
);
```

### 2. PDF Tools
- Merge: upload de 2+ PDFs, download do PDF combinado
- Compress: reduz tamanho do PDF
- Lib: `pdf-lib` (100% client-side, sem servidor)
- UI: dropzone com drag-and-drop, preview do nome dos arquivos, progress bar

### 3. Image Converter
- Converte PNG/JPG → WebP, AVIF, ou redimensiona
- 100% client-side via Canvas API
- UI: dropzone, seletor de formato de saída, slider de qualidade (0-100)
- Download automático do arquivo convertido

### 4. Markdown Preview
- Editor split-screen: esquerda markdown raw, direita HTML renderizado
- Lib: `react-markdown` + `remark-gfm`
- Extras: botão "copiar HTML", contador de palavras, modo fullscreen
- Sem backend — tudo no cliente

### 5. JSON Formatter
- Input: JSON inválido/minificado
- Output: JSON formatado com syntax highlight
- Funcionalidades: validar, minificar, expandir/colapsar nodes
- Lib: `monaco-editor` (lite) ou textarea simples com highlight via `prism-react-renderer`
- Detecção de erro com linha/coluna exata

### 6. Color Palette Generator
- Input: cor hex ou clique em "random"
- Output: paleta harmônica de 5 cores (complementar, análoga, triádica)
- Extras: copiar hex com 1 clique, exportar como CSS variables, preview em cards
- 100% client-side com cálculos HSL

### 7. QR Code Generator
- Input: texto ou URL
- Output: QR Code renderizado em canvas
- Lib: `qrcode.react`
- Download como PNG, controle de tamanho e cor
- 100% client-side

---

## Home page — design e comportamento

A home é o cartão de visita do projeto. Deve:

- Ter um header com nome do projeto + tagline
- Exibir um grid responsivo de cards (2 cols mobile, 3-4 cols desktop)
- Cada `ToolCard` tem: ícone (Lucide), nome, descrição curta, badge de categoria
- Hover state animado nos cards (scale sutil + border highlight)
- Dark mode por padrão, sem toggle (simplicidade)

**`tools-config.ts` — estrutura:**
```typescript
export type Tool = {
  slug: string          // ex: 'url-shortener'
  name: string          // ex: 'URL Shortener'
  description: string   // ex: 'Encurte qualquer link em segundos'
  icon: LucideIcon
  category: 'file' | 'text' | 'image' | 'web' | 'dev'
  isNew?: boolean
}

export const tools: Tool[] = [
  {
    slug: 'url-shortener',
    name: 'URL Shortener',
    description: 'Shorten any link instantly',
    icon: Link2,
    category: 'web',
  },
  // ... demais ferramentas
]
```

---

## Padrões de código

### Componentes
- Sempre functional components com TypeScript
- Props tipadas com `interface`, nunca `type` inline em componentes
- Nenhum `any` — use `unknown` se necessário
- Componentes de UI puros (sem lógica de negócio) ficam em `components/`
- Lógica de negócio fica em `lib/` ou hooks customizados

### Server vs Client
- Por padrão, todos os componentes são Server Components
- Adicionar `'use client'` apenas quando necessário (hooks, eventos, browser APIs)
- Server Actions para mutações que precisam de backend (ex: URL Shortener)

### Exemplo de Server Action (URL Shortener):
```typescript
// app/tools/url-shortener/actions.ts
'use server'

import { createServerClient } from '@/lib/supabase/server'
import { nanoid } from 'nanoid'

export async function shortenUrl(url: string): Promise<{ slug: string } | { error: string }> {
  if (!isValidUrl(url)) return { error: 'URL inválida' }
  
  const supabase = createServerClient()
  const slug = nanoid(6)
  
  const { error } = await supabase
    .from('links')
    .insert({ slug, original_url: url })
  
  if (error) return { error: 'Erro ao salvar. Tente novamente.' }
  
  return { slug }
}
```

### Estilo
- TailwindCSS para tudo — zero CSS modules ou styled-components
- Variáveis de cor via `tailwind.config.ts` (não hardcode de hex)
- `cn()` do shadcn para classes condicionais
- Responsividade sempre: mobile-first, breakpoints `sm`, `md`, `lg`

### Acessibilidade (obrigatório)
- Todos os inputs com `label` associado
- Botões com `aria-label` quando só ícone
- Focus visible em todos os elementos interativos
- Contraste mínimo WCAG AA

---

## Variáveis de ambiente

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Design tokens (Tailwind config)

```typescript
// tailwind.config.ts — paleta base
colors: {
  background: '#0a0a0a',
  surface: '#111111',
  border: '#222222',
  muted: '#333333',
  'muted-foreground': '#888888',
  foreground: '#fafafa',
  primary: '#ffffff',
  accent: '#3b82f6',       // azul para CTAs e highlights
  'accent-hover': '#2563eb',
  success: '#22c55e',
  error: '#ef4444',
  warning: '#f59e0b',
}
```

---

## Ordem de implementação recomendada

```
Dia 1  — Setup: monorepo, Next.js, Tailwind, shadcn, ESLint, deploy vazio na Vercel
Dia 2  — Home page: ToolGrid + ToolCard + Header + Footer (sem ferramentas ainda)
Dia 3  — URL Shortener: Supabase schema + Server Action + UI completa
Dia 4  — PDF Tools: dropzone + pdf-lib + merge + compress
Dia 5  — Image Converter: dropzone + Canvas API + download
Dia 6  — Markdown Preview: split editor + react-markdown
Dia 7  — JSON Formatter: textarea + validação + highlight
Dia 8  — Color Palette: cálculo HSL + UI de cores
Dia 9  — QR Generator: qrcode.react + download PNG
Dia 10 — Polish geral: animações, responsividade, edge cases
Dia 11 — SEO: metadata, og:image por ferramenta, sitemap
Dia 12 — README matador: badges, screenshots, stack, como rodar
Dia 13 — Buffer / fix de bugs pós-deploy
```

---

## README — estrutura sugerida

```markdown
# Quickr Tools

> A collection of fast, privacy-first browser tools. No sign-up. No tracking.

## Features
- 🔗 URL Shortener
- 📄 PDF Merger & Compressor
- 🖼️ Image Converter (PNG → WebP/AVIF)
- ✍️ Markdown Preview
- 🔧 JSON Formatter
- 🎨 Color Palette Generator
- 📱 QR Code Generator

## Tech Stack
Next.js 15 · TypeScript · TailwindCSS · shadcn/ui · Supabase · Vercel

## Running locally
\`\`\`bash
pnpm install
pnpm dev
\`\`\`
```

---

## Prompts iniciais para o Cursor

Use estes prompts na ordem, um por vez:

**Prompt 1 — Setup:**
```
Cria um monorepo com pnpm workspaces. Em apps/web, inicializa um projeto Next.js 15 com App Router, TypeScript strict, TailwindCSS v4 e shadcn/ui. Configura ESLint e Prettier. Cria a estrutura de pastas exatamente como descrita no context.md. Não gera nenhuma página ainda, só a estrutura.
```

**Prompt 2 — Home:**
```
Cria a home page em app/page.tsx. Usa o tools-config.ts com todas as 7 ferramentas. Cria o ToolCard e ToolGrid conforme o context.md. Dark mode, tipografia forte, grid responsivo 2/3/4 colunas. Header com nome do projeto e tagline. Footer simples.
```

**Prompt 3 — URL Shortener:**
```
Implementa o URL Shortener conforme o context.md. Cria o schema no Supabase, a Server Action em actions.ts, e os componentes ShortenForm e ResultCard. O redirect deve funcionar via app/[slug]/page.tsx.
```

*(Continuar com um prompt por ferramenta nas próximas sessões)*

---

## Checklist de qualidade antes do deploy

- [ ] Todas as ferramentas funcionam no mobile (375px)
- [ ] Nenhum `console.log` em produção
- [ ] Variáveis de ambiente configuradas na Vercel
- [ ] og:image e meta tags em todas as páginas
- [ ] Teste manual de cada ferramenta no browser (não só localhost)
- [ ] README com screenshot real do projeto
- [ ] Link do deploy no GitHub
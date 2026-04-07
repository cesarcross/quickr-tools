Quickr Tools — Especificação Completa de Ferramentas e Features
Este documento substitui qualquer instrução anterior sobre ferramentas. Implementar tudo que está aqui mantendo a arquitetura existente (Next.js 15, App Router, TypeScript strict, TailwindCSS, shadcn/ui).

Ferramentas — lista completa (14 no total)
Atualizar o tools-config.ts com todas as ferramentas abaixo, mantendo a estrutura { slug, name, description, icon, category }.

Categoria: url
URL Shortener — já implementado, manter.
QR Code Generator — já implementado, manter.

Categoria: pdf
PDF Merger — já implementado, manter.
Extract PDF Page — usuário faz upload de um PDF e informa o número da página desejada. Faz download dessa página como um novo PDF. Usar pdf-lib client-side. Validar se o número informado existe no documento.
Compress PDF — já implementado, manter.

Categoria: image
Image Converter — já implementado, manter.
Remove Background — usar a lib @imgly/background-removal. Roda modelo ML via WebAssembly no browser, zero upload para servidor. Exibir skeleton com mensagem "Loading AI model…" na primeira execução. Após carregar, exibir dropzone. Após processar, mostrar preview com fundo transparente e botão de download PNG. Mencionar na UI: "100% private — processed in your browser".
Color Palette Generator — já implementado, manter.
Gradient Generator — ferramenta visual para criar gradientes CSS. Controles: tipo (linear/radial), ângulo (slider 0–360), duas ou mais color stops com color picker e posição. Preview ao vivo ocupando metade da tela. Botão para copiar o CSS gerado (background: linear-gradient(...)). Botão "Randomize" para gerar gradiente aleatório bonito. 100% client-side.

Categoria: dev
JSON Formatter — já implementado, manter.
Markdown Preview — já implementado, manter.
Regex Tester — dois campos: um para a expressão regular (com flags: g, i, m, s) e um textarea para o texto de teste. Destacar os matches em tempo real com highlight colorido no texto. Exibir lista dos grupos capturados abaixo. Mostrar mensagem de erro se a regex for inválida. 100% client-side.

Categoria: finance ← nova categoria
Tip Calculator — campos: valor da conta, percentual de gorjeta (botões rápidos: 10%, 15%, 20%, 25% + campo custom), número de pessoas. Output: valor da gorjeta total, valor por pessoa, total por pessoa. Atualização em tempo real sem botão de submit. 100% client-side.
Compound Interest Calculator — campos: valor inicial (principal), aporte mensal, taxa de juros anual (%), período em anos, frequência de capitalização (mensal/anual). Output: valor final, total investido, total de juros ganhos. Gráfico de linha com Recharts mostrando a evolução do patrimônio ano a ano, com duas linhas: "Total investido" vs "Patrimônio com juros". Tooltips no gráfico com valores formatados em moeda. 100% client-side.

Categoria: text
Word Counter — textarea com contagem em tempo real de: palavras, caracteres, caracteres sem espaço, parágrafos, tempo estimado de leitura (considerando 200 palavras por minuto). 100% client-side.

Filtro por categoria na Home
Adicionar filtro acima do ToolGrid com os seguintes botões:
All · URL · PDF · Images · Dev Tools · Finance · Text
Comportamento:

Estado inicial: "All" selecionado
Filtrar o grid ao clicar em uma categoria
Animação de entrada/saída dos cards com Framer Motion AnimatePresence + motion.div com initial={{ opacity: 0, y: 8 }} e animate={{ opacity: 1, y: 0 }}
Botão ativo com fundo accent e texto contrastante
Implementar com useState na home, sem lib externa


Dark / Light Theme
Implementar toggle de tema com next-themes.
Cores Dark (padrão):
css--background: #0a0a0a;
--surface: #111111;
--border: #222222;
--muted: #1a1a1a;
--muted-foreground: #888888;
--foreground: #fafafa;
--accent: #3b82f6;
--accent-hover: #2563eb;
--success: #22c55e;
--error: #ef4444;
Cores Light:
css--background: #ffffff;
--surface: #f8f8f8;
--border: #e5e5e5;
--muted: #f0f0f0;
--muted-foreground: #666666;
--foreground: #0a0a0a;
--accent: #2563eb;
--accent-hover: #1d4ed8;
--success: #16a34a;
--error: #dc2626;
Implementação:

ThemeProvider do next-themes no root layout com attribute="class" e defaultTheme="dark"
Cores via CSS variables no globals.css — :root para light, .dark para dark
Botão de toggle no Header com ícone Sun / Moon do Lucide
Transição suave: transition-colors duration-300 no body
Sem flash de tema errado no SSR


Compound Interest Calculator — detalhe do gráfico
Usar Recharts com LineChart. Duas linhas:

"Total Invested" — cor neutra (muted-foreground)
"With Interest" — cor accent (azul)

Dados: array gerado client-side com um ponto por ano. Exemplo de estrutura:
typescripttype YearData = {
  year: number
  invested: number
  total: number
}
Tooltip customizado mostrando os valores formatados como moeda (usar Intl.NumberFormat). Eixo Y também formatado como moeda abreviada (ex: $10k, $100k).

Remove Background — detalhe de implementação
bashpnpm add @imgly/background-removal
O modelo é baixado automaticamente na primeira chamada. Implementar assim:

Estado modelStatus: 'idle' | 'loading' | 'ready'
Em idle: exibir dropzone normalmente
Ao selecionar imagem: mudar para loading, chamar removeBackground(file) da lib
Em loading: exibir skeleton + progress message
Em ready: exibir resultado com preview e botão de download


Gradient Generator — detalhe de implementação
Controles:

Tipo: linear ou radial (toggle)
Ângulo: slider 0–360 (só para linear)
Color stops: mínimo 2, cada um com color picker nativo (<input type="color">) e slider de posição 0–100%
Botão para adicionar mais color stops (máximo 5)

Output CSS gerado em tempo real:
typescript// Exemplo de output
`linear-gradient(${angle}deg, ${stops.map(s => `${s.color} ${s.position}%`).join(', ')})`
Botão "Copy CSS" com feedback de copiado. Botão "Randomize" gera stops com cores harmônicas (variar HSL com hue espaçado uniformemente).

Regex Tester — detalhe de implementação
Usar String.prototype.matchAll() para encontrar todos os matches com a flag g. Destacar matches no texto com <mark> estilizado com cor accent e fundo semitransparente. Exibir abaixo: número de matches encontrados, lista de grupos capturados se houver. Se a regex for inválida, capturar o erro do new RegExp() e exibir mensagem amigável em vermelho.

Ordem de implementação sugerida
Sessão atual  — Filtro de categorias na home + Dark/Light theme
Próxima sessão — Extract PDF Page + Gradient Generator
Próxima sessão — Regex Tester + Word Counter
Próxima sessão — Tip Calculator + Compound Interest (com gráfico Recharts)
Próxima sessão — Remove Background (deixar por último pela complexidade do modelo ML)
Sessão final   — Polish geral, SEO, README com screenshots

Checklist final antes do deploy

 Todas as 14 ferramentas funcionando
 Filtro de categorias animado na home
 Dark/light theme sem flash no SSR
 Compound Interest com gráfico Recharts
 Remove Background com loading state
 Responsivo em 375px (mobile) e 1440px (desktop)
 Nenhum console.log em produção
 ENV vars configuradas na Vercel
 README com screenshots reais e stack badge
 Link do deploy no GitHub
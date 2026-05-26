---
name: design-system
description: Referência do sistema de design da Rede Pedra Branca — paleta de cores, tipografia (Ipiranga + Heaters), layout dos blocos laranja (header, hero, footer card), convenções de cor de texto e uso da logo. Usar ao adicionar páginas, componentes, ou qualquer ajuste de UI nesse projeto.
---

# Sistema de design — Rede Pedra Branca

Site institucional de rede de postos de combustíveis no Espírito Santo. Stack: Next.js 16 (App Router) + TypeScript + Tailwind v4. Comunicação com o usuário sempre em **português brasileiro**.

Inspiração estética: **Hermès / Aman / Aesop** — sofisticação por restrição cromática, muito espaço em branco, animações sutis, sem ícones decorativos.

## Paleta de cores

Definida como CSS variables em [src/app/globals.css](../../../src/app/globals.css):

| Token | Hex | Uso |
|---|---|---|
| `--background` | `#FAF9F6` | Off-white. Fundo padrão do site. |
| `--surface` | `#FFFFFF` | Branco puro. Cards/elementos elevados sobre o off-white. |
| `--foreground` | `#0F0F0F` | Preto. Texto padrão sobre off-white. |
| `--muted` | `#6B6B6B` | Cinza médio. Texto auxiliar/legendas. |
| `--muted-strong` | `#3A3A3A` | Cinza escuro. Subtítulos/texto secundário. |
| `--stone-warm` | `#E8E4DC` | Tom warm neutro. Fundos de seções intermediárias. |
| `--border` | `#E6E3DC` | Bordas sutis. |
| `--accent` | `#DD5C11` | **Laranja oficial da marca.** |
| `--accent-hover` | `#B94A0C` | Laranja mais escuro pra hover/pressed. |
| `--accent-soft` | `#FBE7D6` | Laranja pálido pra fundos sutis. |

**Importante sobre o laranja:** ele **domina** o header (todas as páginas) e o bloco superior do hero da home (até o marquee de cidades), e o card esquerdo do footer. Nos outros blocos do site, é apenas acento pontual (pontuação, hovers, micro-elementos).

## Tipografia

Carregadas em [src/app/layout.tsx](../../../src/app/layout.tsx) via `next/font/local`:

### Ipiranga (fonte institucional principal)

Arquivos em [src/app/fonts/](../../../src/app/fonts/). 4 pesos: 400 (Regular), 500 (Medium), 700 (Bold), 800 (ExtraBold). Variável CSS: `--font-ipiranga`.

| Uso | Classe Tailwind | Peso |
|---|---|---|
| Títulos (h1, h2, h3) | `font-display` | **700 (Bold)** — aplicado automaticamente pela regra `.font-display` em globals.css |
| Subtítulos, eyebrows, labels, nav | `font-medium` | **500 (Medium)** |
| Body / parágrafos | (default, sem classe) | **400 (Regular)** |

**Gotcha de cascata:** `font-display` define `font-weight: 700` na sua regra custom, mas utilitários do Tailwind como `font-medium` (500) **sobrescrevem** porque a camada de utilities vem depois. Isso é intencional — permite títulos display em peso Medium quando explicitamente pedido (ex: marquee de cidades em [src/app/page.tsx](../../../src/app/page.tsx) que usa `font-display ... font-medium`).

**Itálico:** Ipiranga não tem arquivo de itálico carregado. Onde `italic` é usado (ex: span "presença" em page.tsx), o browser sintetiza faux italic.

### Heaters (slogan)

Apenas para o slogan **"Quem conhece confia!"**. Arquivo: `src/app/fonts/Heaters.otf`. Variável: `--font-heater`. Aplicar via classe `font-slogan`.

Fallback: se a fonte falhar, cai pra `--font-ipiranga`.

### Anti-padrão

- ❌ Não usar Fraunces, Inter ou qualquer outra fonte além de Ipiranga + Heaters.
- ❌ Não importar `next/font/google` — só `next/font/local`.

## Layout — onde o laranja domina

### Header ([src/components/site-header.tsx](../../../src/components/site-header.tsx))

- Sempre `bg-accent` (em todas as páginas, em qualquer estado de scroll).
- Sombra sutil aparece ao scrollar (`shadow-[0_1px_0_0_rgb(0_0_0/0.08)]`).
- Conteúdo (nav, botão CTA, drawer mobile) usa texto **off-white** (`text-background/85`, etc.).
- Drawer mobile também `bg-accent`.

### Hero da home — bloco superior ([src/app/page.tsx](../../../src/app/page.tsx))

Estrutura:
```jsx
<section className="relative overflow-hidden">
  <div className="bg-grain bg-accent">   {/* ← laranja com grão */}
    <Container>... eyebrow, slogan, body, CTAs ...</Container>
  </div>
  <div className="border-y border-border bg-surface/40">
    ... marquee de cidades (off-white, NÃO laranja) ...
  </div>
</section>
```

Tudo dentro do bloco laranja é texto **off-white**, **exceto** o CTA primário "Ver as unidades" que é `bg-foreground text-background` (preto sólido sobre laranja — vira o ponto focal escuro).

### Footer ([src/components/site-footer.tsx](../../../src/components/site-footer.tsx))

Grid de 3 colunas (5+3+4). A primeira coluna (col-span-5) tem `bg-accent p-8 md:p-10` — é um **card laranja contendo** logo + slogan ("Quem conhece confia!") + descrição breve. As outras 2 colunas (Navegar, Onde estamos) ficam off-white normais.

## Convenções de cor de texto

Regra geral:
- **Sobre laranja** (`bg-accent`): texto off-white (`text-background`, `text-background/85`, `text-background/75`).
- **Sobre off-white** (`bg-background`): texto preto/escuro (`text-foreground`, `text-muted-strong`, `text-muted`).
- **CTAs primários**: sempre `bg-foreground text-background` (preto com texto off-white) — funcionam em qualquer contexto.
- **CTAs secundários sobre laranja**: borda + texto off-white, hover inverte (preenche off-white, texto vira escuro). Ex: botão "Fale conosco" no header.

Sobre acessibilidade: off-white sobre `#DD5C11` dá ~4:1 de contraste — bom pra texto médio/grande, aceitável pra pequeno. Se algum texto pequeno parecer apagado, reforçar opacity (`/95` em vez de `/75`).

## Logo

Componente: [src/components/logo.tsx](../../../src/components/logo.tsx). Arquivos: `public/logo_branca.svg` (em uso) + `public/logo_preta.svg` (disponível pra contextos sem fundo laranja, caso surja necessidade).

- A logo é o desenho **branco** dentro de uma "pílula" `bg-accent rounded-sm px-3 py-1.5`.
- Sobre fundos laranja (header, hero, footer card, drawer): a pílula é invisível, só o desenho branco aparece flutuando.
- Sobre fundos off-white (não existe atualmente, mas se voltar): a pílula laranja aparece como um badge da marca.
- Altura default: 36px (largura auto via `RATIO = 384/75`).
- Variant `compact`: 22px.

### Alinhamento dentro de containers laranja

A pílula tem `px-3` interno (12px). Quando a logo está dentro de um container laranja com outros elementos abaixo dela (ex: card laranja do footer), passar `className="-ml-3"` pra compensar o padding e alinhar o desenho com o texto abaixo. Já está aplicado em [src/components/site-footer.tsx](../../../src/components/site-footer.tsx).

```jsx
<Logo className="-ml-3" />   {/* dentro de card laranja com texto abaixo */}
```

## Animações e movimento

- Biblioteca: `motion` (Framer Motion v11+).
- Padrão de entrada: componente `<Reveal>` ([src/components/reveal.tsx](../../../src/components/reveal.tsx)) com `delay` em cascata (0, 0.1, 0.2, ...) — fade + slight translate-up.
- Stats: `<Stat to={N} suffix="+" label="..." />` ([src/components/stat.tsx](../../../src/components/stat.tsx)) com count-up animado.
- Marquee de cidades: animação CSS `@keyframes marquee` em globals.css, 40s loop infinito.
- Grão sutil no hero: classe utilitária `.bg-grain` em globals.css.

## Conteúdo / dados

- 9 unidades + 1 transportadora (PD Transportes) em [src/lib/unidades.ts](../../../src/lib/unidades.ts).
- 5 cidades: Ibiraçu, Fundão, Aracruz, Serra, Vitória.
- Fundação: 1988 (38+ anos de estrada).
- Slogan oficial: **"Quem conhece confia!"** — usar em destaque, sempre em `font-slogan` (Heaters).

## Anti-padrões / não fazer

- ❌ Adicionar uma 4ª cor à paleta (preto, off-white, laranja é tudo).
- ❌ Usar ícones decorativos (Lucide é OK pra função: arrow, menu, X, MapPin — não pra ornamento).
- ❌ Importar fontes do Google Fonts ou de CDN externo.
- ❌ Usar `<img>` direto pra imagens da web (usar `<Image>` do `next/image` com `remotePatterns` configurado em [next.config.ts](../../../next.config.ts)).
- ❌ Tornar o laranja dominante fora do header, hero da home (bloco superior) e card esquerdo do footer.
- ❌ Texto pequeno em `text-muted` (#6b6b6b) sobre laranja — contraste insuficiente; usar `text-foreground/80` ou `text-background/80` conforme o fundo.

## Comandos do projeto

```powershell
npm run dev       # dev server (Turbopack)
npm run build     # build de produção
npm run lint      # ESLint
npx tsc --noEmit  # typecheck
```

**Importante:** quando adicionar uma nova fonte local em `src/app/fonts/`, reiniciar o dev server (Ctrl+C + `npm run dev`). Next.js só registra `next/font/local` no boot.

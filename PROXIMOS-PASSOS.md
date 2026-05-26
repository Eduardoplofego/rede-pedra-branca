# Rede Pedra Branca — Próximos passos

> Status em **2026-05-16**: 1ª versão do site institucional pronta e aprovada visualmente.
> Stack: Next.js 16.2.6 (App Router, Turbopack) + TypeScript + Tailwind v4 + Motion + Leaflet.

---

## Como retomar

Abrir terminal no projeto e rodar:

```powershell
cd "c:\Users\dudup\Projects\Rede Pedra Branca\rede-pedra-branca"
npm run dev
```

Acessar http://localhost:3000.

Páginas existentes:
- `/` — Home
- `/sobre`
- `/unidades` — com mapa interativo (Leaflet) e filtro por cidade
- `/trabalhe-conosco`
- `/contato`

---

## Pendências (em ordem de impacto/esforço)

### Rápido (10–30 min cada)

- [x] ~~**Substituir logo placeholder pelo SVG/PNG oficial**~~
  Feito: logo branca (`public/logo_branca.svg`) sobre pílula laranja em [src/components/logo.tsx](src/components/logo.tsx).
  Versão preta (`public/logo_preta.svg`) também disponível para uso futuro sem o fundo laranja.

- [x] ~~**Ajustar o hex do laranja oficial da marca**~~
  Feito: `--accent` atualizado para `#dd5c11` em [src/app/globals.css](src/app/globals.css) (+ `--accent-hover` `#b94a0c` e `--accent-soft` `#fbe7d6`).

- [ ] **Preencher contatos reais (WhatsApp, e-mail)**
  Arquivo: [src/app/contato/page.tsx](src/app/contato/page.tsx) — constantes `WHATSAPP` e `EMAIL`.

- [ ] **Confirmar cidade do Posto Lagoa Juara**
  Está marcado como Serra em [src/lib/unidades.ts](src/lib/unidades.ts). Verificar.

- [x] ~~**Ano de fundação real**~~
  Feito: 1988 no eyebrow do hero + 38 anos no stat ([src/app/page.tsx](src/app/page.tsx)) + `STATS.fundacao` em [src/lib/unidades.ts](src/lib/unidades.ts) + "três décadas" no footer e nas meta descriptions.

### Médio prazo

- [ ] **Conectar formulários a um backend de e-mail**
  Stubs em [src/components/contact-form.tsx](src/components/contact-form.tsx) e [src/components/career-form.tsx](src/components/career-form.tsx) — procurar `TODO`.
  Sugestão: **Resend** (https://resend.com — plano grátis suficiente). ~15 min para conectar via route handler.

- [ ] **Endereços + coordenadas exatas das 9 unidades**
  Hoje uso o centro das cidades em [src/lib/unidades.ts](src/lib/unidades.ts) (campo `coords`).
  Com os endereços, dá pra geocodificar e ter pin exato no mapa.

- [ ] **Bandeira (BR Distribuidora / Ipiranga) por unidade**
  Hoje a página Sobre mostra só o agregado (6 BR Distribuidora + 3 Ipiranga). Quando souber qual unidade é qual, adicionar campo `bandeira: "BR Distribuidora" | "Ipiranga"` em [src/lib/unidades.ts](src/lib/unidades.ts) e marcar no card/pin de cada unidade em [src/app/unidades/page.tsx](src/app/unidades/page.tsx).

- [ ] **Página individual por unidade (`/unidades/[slug]`)**
  Bom pra SEO local (alguém buscando "Posto Vila Nova Aracruz" cair direto numa página dedicada).

- [ ] **Fotos próprias das unidades**
  Hoje uso 2 imagens da Unsplash (estradas). Uma boa foto por cidade já transforma o site.
  Configurado em [next.config.ts](next.config.ts) — quando trocar pra fotos locais, é só colocar em `public/` e referenciar.

### Quando quiser publicar

- [ ] **Deploy na Vercel** (gratuito, ~5 min)
  `npx vercel` no diretório do projeto. Vincula o projeto e gera URL `*.vercel.app`.
  Depois ligar o domínio próprio (`redepedrabranca.com.br`) no painel.

- [ ] **Open Graph image** (preview ao compartilhar no WhatsApp/Twitter)
  Criar `src/app/opengraph-image.tsx` — Next.js gera automaticamente.

---

## Onde está cada coisa

```
rede-pedra-branca/
├── src/
│   ├── app/
│   │   ├── layout.tsx          ← fontes (Fraunces + Inter), metadata global
│   │   ├── page.tsx            ← Home
│   │   ├── globals.css         ← paleta (variáveis CSS) + Tailwind v4
│   │   ├── sobre/page.tsx
│   │   ├── unidades/page.tsx
│   │   ├── trabalhe-conosco/page.tsx
│   │   └── contato/page.tsx
│   ├── components/
│   │   ├── site-header.tsx     ← nav sticky com mobile drawer
│   │   ├── site-footer.tsx
│   │   ├── logo.tsx            ← ← substituir pelo logo real
│   │   ├── container.tsx
│   │   ├── reveal.tsx          ← wrapper de animação de entrada
│   │   ├── stat.tsx            ← número que conta animadamente
│   │   ├── unidades-map.tsx    ← mapa Leaflet (client)
│   │   ├── unidades-explorer.tsx  ← filtros + mapa + lista
│   │   ├── contact-form.tsx
│   │   └── career-form.tsx
│   └── lib/
│       ├── unidades.ts         ← dados das 9 unidades + PD Transportes
│       └── cn.ts
├── next.config.ts              ← config de imagens remotas (Unsplash)
└── package.json
```

---

## Decisões de design já tomadas (manter ao continuar)

- **Paleta:** off-white `#FAF9F6` + preto `#0F0F0F` + laranja `#dd5c11`. O laranja domina o header e o bloco superior do hero da home (até o marquee de cidades); no resto do site permanece como acento pontual.
- **Tipografia:** Fraunces (display serif) para títulos + Inter para UI.
- **Estilo:** muito espaço em branco, sem ícones decorativos desnecessários, animações sutis na entrada (`motion`), grão fino no hero.
- **Inspiração:** Hermès / Aman / Aesop — sofisticação por restrição cromática.

---

## Comandos úteis

```powershell
npm run dev       # dev server (Turbopack)
npm run build     # build de produção
npm run start     # rodar build em produção localmente
npm run lint      # ESLint
npx tsc --noEmit  # checar tipos sem gerar arquivos
```

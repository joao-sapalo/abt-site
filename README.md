# Africa Builds Tech — novo site

> Built in Africa. Ready for the World.

Este é o site imersivo da **Africa Builds Tech** e reúne as suas três frentes: **ABT Studio** (marcas, sites, aplicações e vídeo), **ABT Foundation** (Academy, Accelerator e Desafios) e o **Evento** anual em Luanda.
Quem visita percorre o site como uma viagem. O título abre-se como uma janela para o vídeo. Cada história fica presa ao ecrã enquanto se faz scroll, e as transições entram como uma cortina.

> ⚠️ **Nada é publicado sem a validação de Leslie DIBY.** As imagens das histórias são ilustrativas e foram geradas por IA. Estão legendadas como tal e nunca representam clientes ou beneficiários reais.

![Abertura do site](docs/images/01-abertura.jpg)

---

## Índice

1. [Capturas](#capturas)
2. [Stack](#stack)
3. [Começar](#começar)
4. [Scripts](#scripts)
5. [Estrutura](#estrutura)
6. [Experiência e animações](#experiência-e-animações)
7. [Conteúdo, línguas e regras da marca](#conteúdo-línguas-e-regras-da-marca)
8. [Variáveis de ambiente](#variáveis-de-ambiente)
9. [CI/CD e deploy](#cicd-e-deploy)
10. [Bibliotecas: escolhidas e sugeridas](#bibliotecas-escolhidas-e-sugeridas)
11. [Documentos do projeto](#documentos-do-projeto)

---

## Capturas

| Abertura: título com o vídeo por dentro | A travessia: o título abre-se ao fazer scroll |
|---|---|
| ![Abertura](docs/images/01-abertura.jpg) | ![Travessia](docs/images/02-abertura-travessia.jpg) |
| **História Studio (fixa ao scroll)** | **Demo ao vivo num telemóvel** |
| ![Jornada Studio](docs/images/03-jornada-studio.jpg) | ![Demo](docs/images/04-demo-telemovel.jpg) |
| **Funil Jovens Talentos 2027** | **Programas da Foundation** |
| ![Funil](docs/images/05-funil-2027.jpg) | ![Programas](docs/images/06-programas-foundation.jpg) |
| **Página ABT Studio** | **ABT Academy** |
| ![Studio](docs/images/07-studio-hero.jpg) | ![Academy](docs/images/08-academy-certificados.jpg) |

| Telemóvel: história em modo “stories” | Telemóvel: demo do restaurante |
|---|---|
| <img src="docs/images/09-mobile-historia-foundation.jpg" width="280" alt="História Foundation no telemóvel"> | <img src="docs/images/10-mobile-demo-restaurante.jpg" width="280" alt="Demo restaurante no telemóvel"> |

---

## Stack

| Camada | Escolha |
|---|---|
| Framework | **React 18** em JavaScript puro |
| Build | **Vite** (arranque instantâneo em dev). Gera um build estático em `site/build/`, ideal para cPanel/VPS |
| Rotas | `react-router-dom` 6, rotas `/:lang/...` (PT, EN, FR) |
| Animação | **GSAP 3 + ScrollTrigger** (máscara da abertura, scrub) |
| Scroll suave | **Lenis** (só em rato/trackpad e fora do modo leve) |
| Tipografia | **Montserrat** self-hosted via `@fontsource` (400/500/700/800) |
| Testes | Vitest + React Testing Library |
| Servidor local | `serve` |
| Alojamento | Apache (cPanel/VPS) com `.htaccess` |

Orçamento atual do build: **JS principal ≈ 132 KB gzip** (limite 150 KB) e **CSS ≈ 7 KB**. As páginas internas são carregadas por lazy-loading.

---

## Começar

Requisitos: **Node 24 LTS** (mínimo 22.12, exigido pelo Vitest e pelo jsdom; ver `.nvmrc`) e npm.

```bash
cd site
npm ci
npm start          # http://localhost:3000 (Vite)
```

Para ver o build de produção:

```bash
cd site
npm run build
npm run serve      # http://localhost:5000
```

---

## Scripts

Corre-se em `site/`.

| Script | O que faz |
|---|---|
| `npm start` | Servidor de desenvolvimento |
| `npm run build` | Build de produção em `site/build/` (gera antes o `sitemap.xml`) |
| `npm test` | Testes em modo watch |
| `npm run test:ci` | Testes uma vez (usado no CI) |
| `npm run lint` | ESLint, zero avisos permitidos |
| `npm run sitemap` | Regenera `public/sitemap.xml` a partir de `src/routes.js` |
| `npm run gallery` | Otimiza as fotos de `imagens-evento/` para a galeria: WebP em 2 tamanhos e metadados |
| `npm run serve` | Serve o build como SPA na porta 5000 |

---

## Estrutura

```text
.
├── 00-LEIA-ME.md, 01-especificacao.html   # dossier original (não alterar)
├── conteudos/ maquete/ marca/ tecnico/    # textos, maquete, logótipos, redirects
├── docs/
│   ├── DEPLOY.md                          # guia de deploy cPanel/VPS + GitHub
│   └── images/                            # capturas deste README
├── .github/
│   ├── workflows/ci.yml                   # lint, testes, build, palavras proibidas
│   ├── workflows/deploy.yml               # deploy automático (SSH/rsync ou FTPS)
│   ├── dependabot.yml
│   └── pull_request_template.md
├── site/                                  # aplicação React (Vite)
│   ├── public/                            # index.html, .htaccess, logos/, sitemap.xml
│   ├── scripts/generate-sitemap.js
│   └── src/
│       ├── components/
│       │   ├── home/       # SignatureHero, Journey, PhoneDemo, Stats, secções
│       │   ├── layout/     # Header, Footer, CookieBanner, Curtain, toggles
│       │   ├── shared/     # PageHero, Section, Doors, Pending
│       │   └── ui/         # Button, Tag, Logo, SplitTitle, MediaSlot, SonaGrid
│       ├── context/        # LightMode, Motion (Lenis), Curtain
│       ├── hooks/          # useSeo, useInView, useCountUp, useMediaQuery
│       ├── i18n/           # config, contexto, dicionários pt/en/fr
│       ├── lib/            # analytics, forms, whatsapp, gsap, ambientSound
│       ├── pages/          # studio/, foundation/, event/, about/, misc/
│       ├── styles/         # tokens.css, base.css, utilities.css
│       └── routes.js       # mapa de rotas (fonte do sitemap)
├── prompt.md               # visão, arquitetura e critérios
└── situation.md            # ponto de situação para handoff entre agentes
```

---

## Experiência e animações

- **Abertura com “vídeo nas letras”**: o título é uma máscara SVG sobre o vídeo. Ao fazer scroll, o GSAP faz zoom através das letras e o site começa.
- **Histórias com scroll inteligente** (Studio, Foundation, Evento):
  - Desktop: um palco fixo (sticky) troca cenas ao ritmo do scroll.
  - Telemóvel: modo “stories”, que avança com toques.
- **Cortina de transição** entre universos, na cor de cada marca.
- **Contadores e funil** dos números oficiais 2026, que animam quando entram no ecrã.
- **Galeria 2026** (`/pt/evento/2026/galeria`), com 36 fotografias reais:
  - túnel 3D em que o scroll atravessa as fotos;
  - capítulos em mosaico com inclinação 3D e foco de luz;
  - visualizador em ecrã inteiro com swipe, teclado, projeção automática e link próprio para cada foto.
- **Trama lusona** (`SonaGrid`) como fundo, com zonas livres para não cruzar logótipos nem títulos.
- **Modo dados leves** (`html.leve`): liga-se sozinho com *Save-Data* ou `prefers-reduced-motion`, ou com o botão no cabeçalho. Desliga o vídeo, o Lenis e as animações pesadas.
- Som ambiente opcional, desligado por omissão.

---

## Conteúdo, línguas e regras da marca

- O **PT** é a língua de origem. EN e FR traduzem o cabeçalho, o rodapé e a página inicial. Nas páginas internas, cada texto sem tradução aparece em PT (fallback por chave).
- As URLs são iguais nas três línguas: `/pt/studio`, `/en/studio`, `/fr/studio`. Há `hreflang` e `x-default`.
- **Regras invioláveis** (o CI verifica parte delas):
  - Não inventar números, nomes, datas, parceiros nem testemunhos. Usar só os números oficiais de 2026.
  - Sem preços: as propostas são “sob orçamento”.
  - Logótipos oficiais apenas, na versão certa para cada fundo (ex.: Foundation `_malachite` sobre verde).
  - Laranja `#E8642C` só em botões de ação e no ponto de partida.
  - Imagens IA sempre com a legenda “Imagens ilustrativas geradas por IA”.
  - Dados pessoais tratados ao abrigo da Lei n.º 22/11 (formulários com consentimento).
- Os conteúdos que ainda não foram fornecidos aparecem como **pendentes**, com placeholders explícitos. Nunca são preenchidos com dados inventados.

---

## Variáveis de ambiente

Copiar `site/.env.example` para `site/.env.local` (desenvolvimento) ou `site/.env.production.local` (build local) e preencher:

| Variável | Uso |
|---|---|
| `REACT_APP_SITE_URL` | URL canónica (SEO, sitemap) |
| `REACT_APP_FORM_ENDPOINT` | Endpoint dos formulários. Sem ele, o formulário abre o WhatsApp |
| `REACT_APP_ACADEMY_URL` | Portal da Academy (o botão só aparece se estiver definido) |
| `REACT_APP_GA_ID`, `REACT_APP_META_PIXEL_ID`, `REACT_APP_TIKTOK_PIXEL_ID` | Analytics, ativos só com consentimento |

Estas variáveis são públicas, porque ficam no bundle. **Nunca** se põem segredos em `REACT_APP_*`.

---

## CI/CD e deploy

- **CI** (`ci.yml`) corre em cada push e PR. Faz lint, testes e build, mostra o tamanho do bundle e procura palavras proibidas no código.
- **Deploy** (`deploy.yml`) corre em cada push para `main` ou manualmente. Faz o build e publica no servidor:
  - `DEPLOY_METHOD=ssh`: rsync por SSH, com backup das últimas 5 versões. Recomendado.
  - `DEPLOY_METHOD=ftp`: FTPS para cPanel partilhado.
  - No fim, um smoke test confirma que `/pt` responde 200.

O passo a passo (segredos, variáveis, chave SSH, cPanel) está em **[docs/DEPLOY.md](docs/DEPLOY.md)**.

---

## Bibliotecas: escolhidas e sugeridas

**Em uso**

- `gsap` + `ScrollTrigger`: timeline e scrub da abertura. É a referência para animação de scroll.
- `lenis`: scroll suave e leve, sincronizado com o ticker do GSAP.
- `react-router-dom`: rotas por língua e lazy-loading das páginas.
- `@fontsource/montserrat`: fontes self-hosted, sem pedidos ao Google.

**Sugestões para fases seguintes** (avaliar sempre o peso no bundle)

- `@react-three/fiber` + `three`: cenas 3D (ex.: mapa de África em 3D no Evento). Pesa ≈ 150 KB+, por isso deve ser carregado só nessa página.
- `lottie-web` (versão light): animações de ícones vindas do After Effects.
- `react-helmet-async`: alternativa ao hook `useSeo`, útil se o site passar a SSR.
- `@sentry/react`: monitorização de erros em produção.
- `web-vitals`: medir LCP, CLS e INP reais e enviá-los para o analytics.
- `react-snap` ou um pré-render: HTML estático por rota para SEO, se for preciso.

---

## Documentos do projeto

- **[prompt.md](prompt.md)**: visão, públicos, arquitetura, design system, critérios de aceitação.
- **[situation.md](situation.md)**: estado atual, próximos passos, decisões e bloqueios. **Lê-se primeiro ao trocar de agente.**
- **[docs/DEPLOY.md](docs/DEPLOY.md)**: deploy em cPanel/VPS e configuração do GitHub.
- **[tecnico/](tecnico/)**: redirecionamentos, mensagens WhatsApp e checklist do dossier.

© Africa Builds Tech. Uso interno até validação.

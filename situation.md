# Ponto de situação — novo site Africa Builds Tech

> **Para agentes:** lê este ficheiro antes de qualquer alteração. Depois confirma `git status`, `git log --oneline -15` e que os testes e o build passam (secção 9).
> **Última atualização:** 2026-12-11. Fase 2 (v1 construída, à espera de conteúdos e validação).

---

## 1. Estado geral

| Campo | Valor |
|---|---|
| Fase | 2 — v1 completa em local; falta remoto, conteúdos reais e validação |
| Saúde do projeto | 🟢 Lint ✔ · 17 testes ✔ · build ✔ (JS 131,7 KB gzip / limite 150) |
| Site em produção | Não |
| Repositório | Git local em `main`; remoto `origin` = `github.com/joao-sapalo/abt-site` (**ainda público — não fazer push até ficar privado**); credencial GitHub guardada no Git Credential Manager |
| Autor dos commits | `joao-sapalo <269934922+joao-sapalo@users.noreply.github.com>` (config local do repo) |
| Commits | ~92 (meta do cliente: ~500 commits com sentido, um por feature ou fix) |
| App | `site/` (Vite 8 + React 18; testes Vitest; ESLint 9 flat config) |
| Node | 24 LTS (`.nvmrc`; mínimo 22.12) |
| Responsável de validação | Leslie DIBY |

---

## 2. O que está feito

**Base**
- [x] Dossier lido integralmente (spec, maquete, conteúdos, marca, técnico).
- [x] `prompt.md`, `situation.md`, `README.md` (com 10 capturas em `docs/images/`), `docs/DEPLOY.md`.
- [x] Scaffold inicial em CRA, migrado para **Vite** a pedido do utilizador (arranque de ~1 s em vez de ~1 min). Scripts `start/dev/build/preview/test/test:ci/lint/serve/sitemap`.
- [x] 48 logótipos oficiais em `site/public/logos/`; Montserrat self-hosted.

**Design system e layout**
- [x] Tokens (cores por universo, tipografia, espaçamentos), base e utilitários.
- [x] Header com menu, seletor de língua, botão de som e botão de dados leves.
- [x] Footer, skip link, barra de progresso do scroll, cortina de transição.
- [x] Banner de cookies com consentimento e altura publicada em `--cookie-h`, para não tapar o hero no telemóvel.
- [x] Trama lusona `SonaGrid` com zonas livres à volta de logótipos e títulos.

**Experiência**
- [x] `SignatureHero`: máscara SVG com o “vídeo nas letras”, zoom por scroll (GSAP ScrollTrigger), palavras rotativas e chips que abrem a cortina.
- [x] `Journey` (Studio, Foundation, Evento) com três modos:
  - pin: palco sticky no desktop;
  - stories: toques no telemóvel;
  - stack: modo leve.
- [x] Demo ao vivo num telemóvel (restaurante, loja, hotel, empresa), Números 2026 e Funil Jovens Talentos.
- [x] Secções da home: Studio demo, Programas, Edição 2027, Prova, Sobre, Portas.
- [x] Modo dados leves: liga-se com *Save-Data*, *reduced motion* ou o botão; desliga o Lenis e o vídeo.

**Páginas** (20 rotas × PT/EN/FR, lazy-loaded)
- [x] Studio, Studio/Demos, Studio/Portfólio.
- [x] Foundation, Academy, Accelerator, Desafios.
- [x] Evento 2026 (com teaser em rolos de filme), Evento 2027.
- [x] **Galeria 2026** (`/:lang/evento/2026/galeria`), com 36 fotografias reais da 1.ª edição:
  - túnel 3D: o scroll move a câmara através das fotos;
  - 4 capítulos em mosaico 16:9, com inclinação e foco de luz que seguem o rato;
  - visualizador em ecrã inteiro: teclado, swipe, projeção automática, miniaturas e link por foto (`#foto-07`).
- [x] Sobre, Equipa, Imprensa (kit de logótipos), Parceiros.
- [x] Contacto, Notícias, Privacidade, Termos, Aviso legal, 404.

**Funcionalidades**
- [x] i18n próprio: PT é a origem. EN e FR cobrem o shell e a home; o resto cai para PT, chave a chave.
- [x] Formulários com validação, consentimento (Lei 22/11) e honeypot. Enviam para o endpoint configurável ou, sem ele, abrem o WhatsApp.
- [x] Mensagens WhatsApp pré-preenchidas por contexto (`lib/whatsapp.js`).
- [x] Analytics por dataLayer, ativo só com consentimento.
- [x] SEO por rota: title, description, canonical, hreflang, x-default, OG.
- [x] `sitemap.xml` com 57 URLs, gerado no prebuild.
- [x] `.htaccess`: SPA fallback, 301 do site antigo, HTTPS, cache e cabeçalhos de segurança.

**Qualidade e CI/CD**
- [x] Testes: i18n, routes, whatsapp, analytics, forms e App.
- [x] Verificado no browser:
  - desktop: abertura, jornada fixa, Studio, Academy;
  - 375 px: sem scroll horizontal, modo stories, demo.
- [x] `ci.yml`: lint, testes, build, tamanho do bundle, grep de palavras proibidas.
- [x] `deploy.yml`: SSH/rsync com backup, ou FTPS, mais smoke test.
- [x] Dependabot e template de PR.

---

## 3. Em curso / próximo imediato

- [ ] **Criar o repositório remoto (privado)** e fazer push. Precisa da ação do utilizador (secção 6).
- [ ] Configurar no GitHub os Secrets e Variables do deploy, seguindo `docs/DEPLOY.md`.

---

## 4. Próximos passos (ordem recomendada)

1. Remoto GitHub privado → `git remote add origin … && git push -u origin main`.
2. Secrets de deploy e ambiente `production` com aprovação obrigatória (Leslie).
3. Criar `og-image.png` (1200×630, logótipo oficial). Está referenciado em `public/index.html` e `useSeo.js`, mas ainda não existe.
4. JSON-LD `Organization` + `Event` (só com dados validados).
5. Traduzir as páginas internas para EN/FR em `en.js`/`fr.js`. Criar `en-pages.js`/`fr-pages.js` no mesmo formato que `pt-pages.js`.
6. Rota de artigo `/:lang/noticias/:slug`, quando houver notícias reais.
7. Lazy-load dos dicionários EN/FR, para reduzir o bundle principal.
8. Medir Lighthouse mobile e documentar os valores. Objetivo: LCP < 2,5 s.
9. Substituir os placeholders (`Pending`, `MediaSlot`) pelos conteúdos reais da secção 6.
10. Validação de Leslie e publicação.

---

## 5. Decisões tomadas

| Data | Decisão | Motivo |
|---|---|---|
| 2026-12-11 | App em `site/`, dossier preservado na raiz | Não alterar referências; deploy claro. |
| 2026-12-11 | ~~CRA (`react-scripts@5.0.1`)~~ → **Vite** | O CRA arrancava muito devagar. O Vite gera o mesmo tipo de build estático para cPanel. |
| 2026-12-11 | Vite mantém `build/` com `static/js|css|media` e o prefixo `REACT_APP_` (`envPrefix`) | Deploy, `.htaccess`, CI e segredos do GitHub ficam iguais. Ficheiros com JSX passaram a `.jsx`; usar `import.meta.env.*`, nunca `process.env`. |
| 2026-12-11 | ESLint 9 (não 10) | `eslint-plugin-jsx-a11y` ainda não suporta ESLint 10. |
| 2026-12-11 | GSAP + ScrollTrigger + Lenis (Lenis no ticker do GSAP) | Scroll imersivo, sincronizado e leve. |
| 2026-12-11 | Lenis só em pointer fino e fora do modo leve | Toque nativo é melhor no telemóvel. |
| 2026-12-11 | Histórias: sticky CSS (sem pin do GSAP) | Menos JS, sem saltos de layout. |
| 2026-12-11 | i18n próprio com fallback PT por chave | EN/FR ainda são rascunho; nada fica vazio. |
| 2026-12-11 | URLs iguais nas 3 línguas | Simplicidade e hreflang direto. |
| 2026-12-11 | Formulários: endpoint configurável + fallback WhatsApp | Funciona já em alojamento estático. |
| 2026-12-11 | Logo Foundation `_malachite` sobre fundo verde | A versão `_dark` tem traço malaquite e desaparece no verde. |
| 2026-12-11 | Título do PageHero com animação CSS (sem observer) | Pinta logo, melhor LCP. |
| 2026-12-11 | Botão do portal Academy só com `REACT_APP_ACADEMY_URL` | URL do portal ainda não validada. |
| 2026-12-11 | Sem preços, sem dados inventados; IA sempre legendada | Regras absolutas do dossier. |
| 2026-12-11 | Todos os commits em nome de `joao-sapalo` (email noreply do GitHub); histórico reescrito antes do 1.º push, original em `backup/autor-original` | Pedido do utilizador: commits ligados à sua conta. |
| 2026-12-11 | Repositório deve ser **privado** | `prompt.md` contém notas internas e nomes restritos. |

---

## 6. Bloqueios e dependências externas

| Item | Estado | Precisa de |
|---|---|---|
| Repositório GitHub (remoto) | ⏳ Criado mas **público**; push adiado pelo utilizador | Utilizador: tornar privado e autorizar o push |
| Credenciais VPS/cPanel → GitHub Secrets | ❌ Não configuradas | João (nunca no chat) |
| Endpoint dos formulários (admin) | ❌ Não recebido | Equipa técnica |
| IDs de analytics (Meta, TikTok, GA) | ❌ Não recebidos | Equipa técnica |
| URL do portal Academy | ❌ Não validado | Agente Academy |
| Retrato, biografia e citação de Leslie | ❌ Não recebidos | Leslie / Elísio |
| Fotos e vídeos reais 2026 (vídeo do hero) | 🟡 36 fotos recebidas (galeria); vídeo do hero ainda não | Elísio |
| Autorização de imagem das pessoas nas fotos da galeria | ❌ Por confirmar antes de publicar (Lei 22/11; o dossier pede acordo escrito dos jovens) | Leslie |
| Nomes e fichas dos 16 projetos Accelerator | ❌ Não recebidos | Agente Accelerator |
| Programa 2027 | ❌ Não validado | Leslie |
| Revisão das traduções EN/FR | ❌ Pendente | Tradutor nativo |

**Importante:** não inventar nenhum destes dados. Os placeholders explícitos (`Pending`) ficam até chegarem os conteúdos reais.

---

## 7. Mapa do repositório

```text
.
├── 00-LEIA-ME.md, 01-especificacao.html   # dossier original (não alterar)
├── conteudos/ maquete/ marca/ tecnico/    # referência
├── docs/DEPLOY.md, docs/images/           # deploy + capturas do README
├── .github/                               # ci.yml, deploy.yml, dependabot, PR template
├── .claude/launch.json                    # previews: abt-site (3000), abt-build (5000)
├── site/                                  # aplicação React (ver README §Estrutura)
├── prompt.md · situation.md · README.md
```

Ficheiros-chave para editar conteúdos:
- `site/src/i18n/dictionaries/pt.js`: shell e home.
- `site/src/i18n/dictionaries/pt-pages.js`: páginas internas.
- `site/src/routes.js`: rotas e navegação. Também é a fonte do sitemap.
- `site/src/lib/whatsapp.js`: número e mensagens.

---

## 8. Diário de bordo

### 2026-12-11 — Fase 0
- Dossier lido; `prompt.md` e base do repositório.

### 2026-12-11 — Fase 1 (construção)
- Scaffold CRA, design system, layout, abertura imersiva, jornadas, home completa.
- 19 páginas em PT, EN e FR, i18n, formulários, cookies, analytics, SEO, sitemap, `.htaccess`.
- CI/CD (ci, deploy, dependabot).
- Correções visuais:
  - banner de cookies sobre o hero;
  - legenda das histórias sobre o título;
  - trama a cruzar logótipos;
  - logo Foundation invisível no verde;
  - LCP do PageHero.

### 2026-12-11 — Migração para Vite
- `react-scripts` removido; Vite 8 + Vitest 5 + ESLint 9. Dev server pronto em ~0,7 s; build em ~2 s; JS principal 131 KB gzip.
- PostgreSQL 18 instalado no PC do utilizador via winget (fora do projeto; o site ainda não usa base de dados).

### 2026-12-11 — Galeria imersiva 2026
- Originais em `site/imagens-evento/`. `npm run gallery` (sharp) gera `public/galeria/2026/NN.webp` (1920 px), `NN-sm.webp` (640 px) e `src/data/gallery2026.json` (dimensões, cor dominante, pré-visualização desfocada). O resultado vai para o git; o CI não precisa de sharp.
- Capítulos e seleção do túnel: `src/data/gallery2026.js`. Ao acrescentar fotos, correr `npm run gallery` e pôr os novos ids num capítulo (há um teste que o exige).
- Componentes em `src/components/gallery/`: DepthTunnel, GalleryChapter, Lightbox e GalleryTeaser.
- As legendas descrevem só o que se vê nas fotos: sem nomes de pessoas, sem dados inventados.
- O `react-router-dom` foi atualizado para a 7.18 (alteração do utilizador, testada e incluída). JS principal: 138 KB gzip.

### 2026-12-11 — Fase 2 (documentação)
- 10 capturas em `docs/images/`; README completo; `docs/DEPLOY.md`; este ficheiro atualizado.
- Problemas de ambiente para o próximo agente:
  - O Edge headless e o puppeteer não arrancam no sandbox. Para capturas, usar o painel do browser (preview `abt-build`) e copiar os JPG de `tool-results`.
  - Não há Python. Usar scripts Node para edições em lote.
  - O `npm install` em OneDrive é lento (> 10 min); correr em background.

---

## 9. Como validar o estado atual

```bash
git status
git log --oneline -15
cd site && npm ci
npm run lint
npm run test:ci
npm run build && npm run serve   # http://localhost:5000
```

---

## 10. Regras de handoff

1. Antes de terminar a sessão, atualiza as secções 1, 2, 3 e 8.
2. Regista decisões novas na secção 5 e bloqueios na secção 6.
3. Commits sempre com o autor `joao-sapalo` (já configurado no repo; não mudar `user.name`/`user.email`). **Sem** linhas `Co-Authored-By` de agentes/IA: o único contribuidor é o utilizador. Um commit por feature ou fix, em Conventional Commits (`feat(scope):`, `fix(scope):`, `docs:` …).
4. Não apagues trabalho de outro agente sem confirmar no histórico.
5. Mantém o dossier original intacto. Nunca escrevas “em constituição” e nunca menciones as entidades proibidas (o CI verifica).
6. Nada vai para produção sem a validação de Leslie DIBY.

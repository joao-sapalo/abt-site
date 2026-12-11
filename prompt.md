# Prompt do projeto — novo site Africa Builds Tech

> Documento de direção para humanos e agentes. Última atualização: 11 de dezembro de 2026.
> Este ficheiro descreve **o que estamos a construir, porquê, como e com que critérios de aceitação**.
> O ponto de situação operacional está em [`situation.md`](./situation.md). A entrada rápida está no [`README.md`](./README.md).

---

## 1. Visão

Construir o novo site oficial da **Africa Builds Tech (ABT)** — uma experiência digital imersiva, profissional e leve — que apresente a marca-mãe, os seus três universos (**ABT Studio**, **ABT Foundation** e o **evento anual**) e a página **Sobre nós**, conduzindo o visitante à ação certa em poucos cliques.

O site deve transmitir a ideia de **viajar dentro da página**: a abertura vive dentro das letras `AFRICA BUILDS`, os universos são capítulos com scroll cinematográfico, e cada transição tem intenção. Não é um site de efeitos gratuitos: é uma narrativa de marca com performance, acessibilidade e conteúdo real.

### Frase de posicionamento

> **Built in Africa. Ready for the World.**
> Formamos, construímos e mostramos o que Angola sabe fazer: marcas, competências e projetos prontos para o mundo.

### Objetivos de negócio

1. Aumentar pedidos de orçamento do **ABT Studio** (WhatsApp e formulário).
2. Aumentar inscrições e pedidos de informação dos programas da **ABT Foundation**.
3. Captar parceiros e inscrições para o **evento de 2027**.
4. Dar credibilidade institucional à marca, com números oficiais e conteúdo validado.
5. Medir conversão por botão e por página, como em 2026 (7 034 visitantes, 28,7% de conversão).

### Objetivos de experiência

- Primeiro ecrã memorável em menos de 2,5 s em 4G lenta.
- Sensação de continuidade e profundidade durante o scroll.
- Navegação clara mesmo com muita animação.
- Funcionar bem em Android de entrada de gama, telemóvel, tablet e desktop.
- Respeitar `prefers-reduced-motion`, `Save-Data` e o modo **dados leves**.
- Texto completo e navegável mesmo sem JavaScript de animação.

---

## 2. Públicos

| Público | Necessidade | Ação principal |
|---|---|---|
| Pequenos negócios (restaurantes, lojas, salões, perfumarias) | Ver o que a ABT Studio faz e pedir uma demo | WhatsApp / “Quero a minha demo” |
| Empresas, hotéis e instituições | Perceber capacidade para sites imersivos, eventos e vídeo | Pedir orçamento |
| Jovens angolanos | Formação gratuita, certificado e projetos | Entrar na Academy / participar |
| Universidades e estudantes | Desafios reais com empresas | Propor / participar num desafio |
| Investidores, parceiros, imprensa | Credibilidade, números, evento 2027 | Ser parceiro / contactar |

---

## 3. Arquitetura de marca

- **Africa Builds Tech (ABT)** — marca-mãe e evento anual. Assinatura: “Built in Africa.”
- **ABT Studio** — braço comercial: branding, sites, aplicações e vídeo. Tratamento por “você”.
- **ABT Foundation** — braço de impacto: “From Angola to Africa”.
  - **ABT Academy** — formação online gratuita. Tratamento por “tu”.
  - **ABT Accelerator** — acompanhamento dos 16 projetos do concurso 2026.
  - **ABT Desafios** — problemas reais propostos por empresas, resolvidos por estudantes.
- **Evento anual** — Summit + Baobab Live + Jovens Talentos + final ABT Desafios.

### Regras invioláveis

- Só usar os logótipos de `marca/logos/`, na versão correta para o fundo.
- Cores oficiais de `marca/tokens.css`. Laranja `#E8642C` só para ações e ponto de partida.
- Nunca escrever “em constituição”.
- Nunca mencionar COMTELL nem Reinaldo de Sousa Viriato.
- Não inventar números, nomes, datas, parceiros ou testemunhos.
- Números oficiais 2026: Summit 200; Baobab Live 3 000+; ≈2 000 jovens formados; 3 241 inscritos online; 755 candidaturas (960 jovens nas equipas), 112 dossiers completos, 16 projetos expostos, 3 vencedores; 20 províncias em 21; 524 instituições; 7 034 visitantes; 28,7% de conversão.
- Logótipos de terceiros e retratos só com autorização escrita.
- Personagens gerados por IA nunca são apresentados como clientes ou beneficiários reais.
- Legendas “Imagens ilustrativas geradas por IA” em todos os capítulos IA.
- Nenhum preço visível. “Preço sob orçamento.”
- Dados pessoais: Lei n.º 22/11.

---

## 4. Mapa de URLs

Estrutura em `/pt` (padrão), `/en` e `/fr`. Slugs iguais nas três línguas, com `hreflang` e `x-default`.

| URL | Página | Ação principal |
|---|---|---|
| `/pt` | Início | Entrar num universo |
| `/pt/studio` | ABT Studio | Pedir orçamento |
| `/pt/studio/demos` | Demos por setor | Quero a minha demo |
| `/pt/studio/portfolio` | Portfolio | Pedir orçamento |
| `/pt/foundation` | ABT Foundation | Começar grátis / Apoiar |
| `/pt/foundation/academy` | ABT Academy | Entrar na Academy |
| `/pt/foundation/accelerator` | ABT Accelerator | Conhecer os 16 projetos |
| `/pt/foundation/desafios` | ABT Desafios | Propor um desafio / Participar |
| `/pt/evento/2026` | Balanço 2026 | Receber novidades 2027 |
| `/pt/evento/2027` | Edição 2027 | Receber novidades / Ser parceiro |
| `/pt/sobre` | Sobre nós | Falar connosco |
| `/pt/sobre/equipa` | Equipa | Contacto |
| `/pt/sobre/imprensa` | Imprensa | Kit de imprensa |
| `/pt/sobre/parceiros` | Parceiros | Ser parceiro |
| `/pt/noticias` | Notícias | Ler artigo |
| `/pt/noticias/:slug` | Artigo | Partilhar / contactar |
| `/pt/contacto` | Contacto | Formulário ou WhatsApp |
| `/pt/privacidade` | Privacidade | — |
| `/pt/termos` | Termos | — |
| `/pt/aviso-legal` | Aviso legal | — |
| `*` | 404 | Voltar ao início |

### Redirecionamentos 301

- `/pt/concurso` → `/pt/evento/2026#jovens-talentos`
- `/pt/formacao` → `/pt/foundation/academy`
- `/pt/imprensa` → `/pt/sobre/imprensa`
- Equivalentes em `/en` e `/fr`.
- URLs legais atuais mantidas.

---

## 5. Experiência e animações

### 5.1 Abertura assinatura — “vídeo nas letras”

- Secção de 230vh com `position: sticky`.
- O média (vídeo ou imagem com movimento) é visto através de uma máscara SVG com as palavras **AFRICA BUILDS**.
- Ao descer, as letras crescem até o média ocupar o ecrã.
- Depois entram a faixa laranja com **BRANDS · TALENT · FOR THE WORLD** e a frase do universo ativo.
- Três botões de universo sempre visíveis.
- No modo leve: imagem fixa, texto direto, sem máscara nem autoplay.

### 5.2 Histórias com scroll inteligente

- Cada universo é uma “jornada” de 5–6 planos.
- Desktop: secção com sticky, o progresso do scroll escolhe o plano ativo.
- Telemóvel: formato stories, toque à esquerda/direita, barras de progresso, avanço automático de 5 s, pausa ao tocar.
- Cada plano é uma imagem/vídeo com legenda e frase grande. O texto está sempre no HTML.
- Os vídeos só tocam quando o plano está ativo e visível; pausam fora do ecrã.
- Modo leve: planos empilhados, sem autoplay.

### 5.3 Outros componentes

- **Cortina de transição** entre universos, na cor do universo, 0,5 s.
- **Títulos palavra a palavra** ao entrar no ecrã.
- **Contadores** com valores oficiais, valor final no HTML.
- **Funil Jovens Talentos** com barras à escala real (755 → 112 → 16 → 3).
- **Demo no telemóvel**: 4 setores, o site dentro do telemóvel muda cores, produtos e botão.
- **Portas finais** “O que quer construir?” com fundo de areia no hover.
- **Som de ambiente** opcional, desligado por defeito. Web Audio sintetizado; no futuro, ficheiro curto em loop ≤300 KB.
- **Grelha sona** animada: uma única linha luminosa percorre o treillis, respeitando a carta.
- **Barra de progresso de leitura** e indicador de capítulo.

### 5.4 Performance das animações

- GSAP + ScrollTrigger para timelines e pinning.
- Lenis para scroll suave no desktop; scroll nativo no telemóvel.
- `requestAnimationFrame` para o que for simples.
- Sem vídeos em autoplay no primeiro ecrã em mobile.
- `IntersectionObserver` para tudo o que entra no ecrã.
- `prefers-reduced-motion` desliga tudo e ativa o modo leve.

---

## 6. Stack técnica

| Camada | Escolha | Justificação |
|---|---|---|
| Base | **React 18 puro com JavaScript** | Pedido do cliente; código simples, sem TypeScript. |
| Build | **Vite 8** | Arranque em menos de 1 s; `npm run build` gera `build/` estático para cPanel/VPS. |
| Routing | **react-router-dom 6** | Rotas por língua, lazy loading, redirects. |
| Animação | **GSAP + ScrollTrigger** | Timelines fiáveis, pinning e scrub. |
| Scroll suave | **Lenis** | Leve, integra com GSAP. |
| Estado | React Context + hooks | Sem Redux; estado local e simples. |
| i18n | Dicionários próprios | Evita dependência pesada; PT/EN/FR sob controlo. |
| SEO | Hook próprio + JSON-LD | Metadados por rota, canonical, hreflang, OG. |
| Estilos | CSS moderno + design tokens | Sem Tailwind; controlo total da identidade ABT. |
| Testes | Vitest + React Testing Library | Mesma API do Jest, integrado no Vite. |
| CI/CD | GitHub Actions | Lint, testes, build e deploy por SSH/rsync ou FTP. |

### Dependências de produção previstas

- `react`, `react-dom`
- `react-router-dom`
- `gsap`
- `lenis`

### Dependências de desenvolvimento previstas

- `vite`, `@vitejs/plugin-react`, `vitest`, `jsdom`
- `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`
- `eslint` 9 (flat config com `react`, `react-hooks`, `jsx-a11y`)
- `sharp` (otimização de imagens, opcional)
- `serve` (pré-visualização local do build)

### Nota sobre o CRA → Vite

O projeto começou em CRA (`react-scripts@5.0.1`), mas o arranque era muito lento e foi migrado para **Vite** a pedido do cliente. O build continua estático, na mesma pasta `build/` (`static/js|css|media`), com o prefixo `REACT_APP_` nas variáveis de ambiente. O deploy em cPanel não muda. Node recomendado: **24 LTS** (mínimo 22.12); validado também em Node 26.

---

## 7. Estrutura do repositório

```text
.
├── 00-LEIA-ME.md               # dossier original
├── 01-especificacao.html       # dossier original
├── conteudos/                  # textos, media, prompts (dossier)
├── maquete/                    # maquete HTML de referência (dossier)
├── marca/                      # tokens e 48 logótipos (dossier)
├── tecnico/                    # redirects, WhatsApp, checklist (dossier)
├── docs/
│   └── images/                 # imagens do README e capturas
├── site/                       # aplicação React (Vite)
│   ├── public/
│   │   ├── fonts/              # Montserrat self-hosted
│   │   ├── logos/              # logótipos oficiais
│   │   ├── media/              # imagens ilustrativas
│   │   ├── .htaccess           # SPA + cache + redirects (cPanel)
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   └── src/
│       ├── components/
│       ├── content/
│       ├── data/
│       ├── hooks/
│       ├── lib/
│       ├── pages/
│       └── styles/
├── .github/workflows/          # CI e deploy
├── prompt.md                   # este documento
├── situation.md                # ponto de situação
└── README.md
```

---

## 8. Design system

### Cores

| Token | Valor | Uso |
|---|---|---|
| `--abt-nuit` | `#111B2E` | Fundo principal, texto sobre areia |
| `--abt-sable` | `#F2E6D3` | Texto principal, superfícies claras |
| `--abt-orange` | `#E8642C` | Botões de ação e ponto de partida |
| `--abt-orange-text` | `#A8441A` | Texto laranja acessível sobre claro |
| `--abt-papier` | `#FBF7F0` | Papel, fundos claros |
| `--abt-ardoise` | `#3A4250` | Texto secundário |
| `--abt-brume` | `#9AA3B2` | Texto terciário |
| `--abt-filet` | `#E1D9CA` | Linhas |
| `--abt-encre` | `#0D0F14` | Universo Studio |
| `--abt-graphite` | `#23262E` | Superfícies Studio |
| `--abt-pierre` | `#8A8F99` | Texto secundário Studio |
| `--abt-malachite` | `#1F7A5C` | Universo Foundation |
| `--abt-malachite-dark` | `#18644B` | Superfícies Foundation |

### Tipografia

- **Montserrat** self-hosted (OFL), pesos 400/500/700/800, `font-display: swap`.
- Títulos 800, `letter-spacing: -0.02em`, line-height 1.04.
- Bandeaux 700, maiúsculas, `letter-spacing: 0.14em`.
- Corpo 400, 16–18 px, line-height 1.6.
- Texto mínimo 13 px; alvos de toque ≥44 px.

### Princípios visuais

- Azul-noite dominante, areia como luz, laranja como ação.
- Treillis sona como textura (15%) ou presença (30%), nunca sobre fotos.
- Uma única linha acesa por suporte.
- Fotografia real ou ilustração claramente marcada; sem banco de imagens genérico.
- Movimento com propósito, nunca a competir com o conteúdo.

---

## 9. Conteúdo e i18n

- PT é a língua-fonte; EN e FR são traduções completas.
- Textos PT a rever por falante angolano; nenhum conteúdo inventado.
- `[A INSERIR]` no dossier significa **não inventar**.
- O site deve mostrar placeholders elegantes e honestos para conteúdos em falta:
  - “Ficha, nome e fotografia a integrar com acordo escrito.”
  - “Retrato real a integrar. Por Elísio.”
  - “Datas, locais e programa completo: a anunciar.”
- Notícias: artigos reais só quando validados. Até lá, comunicados baseados em informação já validada.
- Formulários guardam a página de origem e o tipo de pedido.
- Botões WhatsApp usam as mensagens de `tecnico/whatsapp.csv`.

---

## 10. Funcionalidades

### 10.1 Formulários

Campos mínimos: nome, contacto (e-mail ou WhatsApp), tipo de pedido, mensagem, consentimento obrigatório e página de origem.

- Endpoint configurável em `REACT_APP_FORM_ENDPOINT`.
- Sem endpoint: fallback para WhatsApp com mensagem pré-preenchida.
- Honeypot anti-spam.
- Validação acessível com mensagens de erro.
- Estado de sucesso e de erro.
- Evento de analytics `lead_submit`.

### 10.2 WhatsApp

Número: **+244 942 649 399**. Ligações `wa.me` com mensagem por botão. Mostrar sempre o número em texto no rodapé/contacto.

### 10.3 Estatísticas e consentimento

- Banner de cookies em baixo, nunca por cima do título no telemóvel.
- Categorias: necessários, análise, marketing.
- Meta e TikTok só depois de consentimento de marketing.
- Eventos por clique em botões de ação (nome + página) e por submissão de formulário.
- Sem IDs configurados, o sistema funciona em modo no-op e `dataLayer`.

### 10.4 SEO

- `title`, `description`, `canonical`, Open Graph e Twitter Card por página e língua.
- `hreflang` pt/en/fr + `x-default`.
- `sitemap.xml`, `robots.txt`.
- Dados estruturados `Organization` e `Event` (2027, apenas com programa validado).
- URLs limpas com fallback SPA no `.htaccess`.

### 10.5 Acessibilidade

- Skip link.
- Foco visível laranja.
- Navegação por teclado no menu, setores, stories e formulários.
- `aria-current`, `aria-expanded`, `aria-selected`, `aria-live` onde necessário.
- Imagens com `alt`; mídia decorativa com `aria-hidden`.
- Contraste verificado.
- `prefers-reduced-motion` e modo leve.

### 10.6 Modo dados leves

- Caixa no topo da abertura e no menu.
- Guardado em `localStorage`.
- Ativado automaticamente com `Save-Data` ou `prefers-reduced-motion`.
- Sem vídeo, sem Lenis, sem animações; texto completo.

---

## 11. Performance — orçamento

| Métrica | Alvo |
|---|---|
| LCP em 4G lenta | < 2,5 s |
| Total na abertura (telemóvel) | < 1 MB |
| JavaScript inicial | < 150 KB gzip (meta; medir e documentar) |
| Imagens | WebP/AVIF, `srcset`, ≤200 KB na maior |
| Vídeos | MP4+WebM, 720p, ≤1,5 MB por plano |
| Fontes | Montserrat woff2, subconjunto latino, `swap` |
| Cache | hash nos ficheiros + cache longa no `.htaccess` |

Se o orçamento de JS não for atingido com React + router + GSAP + Lenis, documentar a medição e as otimizações (code splitting, lazy routes, tree-shaking). A experiência não pode sacrificar o conteúdo.

---

## 12. Deploy

### cPanel/VPS

1. `cd site && npm ci && npm run build`
2. Enviar o conteúdo de `site/build/` para `public_html/` (ou subpasta).
3. Garantir que `.htaccess` é enviado (ficheiro oculto).
4. Configurar variáveis de ambiente no build (`REACT_APP_*`) ou usar os valores por omissão.

### CI/CD

- **CI**: lint + testes + build em cada push/PR.
- **Deploy VPS**: `rsync` por SSH para a pasta de destino, com backup e `chmod`.
- **Deploy cPanel**: alternativa por FTP, com `SamKirkland/FTP-Deploy-Action`.
- Segredos necessários: `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`, `VPS_PATH`; ou `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_SERVER_DIR`.

### Resposta sobre automação da VPS

Sim, é possível automatizar a VPS **se** houver acesso autorizado (SSH ou API do fornecedor) e rede disponível. O correto é configurar os segredos no GitHub e deixar o pipeline fazer o deploy. Credenciais nunca devem ser coladas no chat nem commitadas.

---

## 13. Etapas

1. Base do repositório, documentação e decisões. ✅
2. Scaffold (CRA → Vite), dependências e estrutura. ✅
3. Design system, fontes, logótipos e layout base. ✅
4. Abertura imersiva e histórias com scroll. ✅
5. Página inicial completa. ✅
6. Studio, Foundation, Evento, Sobre, Notícias, Contacto e legais. ✅
7. i18n PT/EN/FR. 🟡 (EN/FR: shell + home; páginas internas em PT)
8. Formulários, WhatsApp, cookies, analytics e SEO. ✅
9. Imagens ilustrativas, capturas e README. ✅ (capturas; imagens IA finais pendentes)
10. Testes, acessibilidade, performance e correções. 🟡 (testes ✅; Lighthouse por medir)
11. CI/CD e documentação de deploy. ✅
12. Validação de Leslie e publicação. ⏳

---

## 14. Critérios de aceitação

- [x] Todas as rotas do mapa de URLs existem em PT, EN e FR.
- [x] A abertura “vídeo nas letras” funciona em desktop e telemóvel.
- [x] As três histórias funcionam com scroll (desktop) e toque (telemóvel).
- [x] Modo dados leves e `prefers-reduced-motion` desligam vídeo/animação.
- [x] Menu, línguas, WhatsApp e rodapé em todas as páginas.
- [x] Formulários validam, registam consentimento e têm fallback.
- [x] Banner de cookies não bloqueia o título no telemóvel.
- [x] SEO por página e língua, `sitemap.xml` e `.htaccess`.
- [x] Sem scroll horizontal a 360 px.
- [ ] Lighthouse mobile documentado; LCP < 2,5 s no ambiente de teste.
- [x] Sem textos, números, nomes ou datas inventados.
- [x] Logótipos oficiais, versões corretas, sem deformação.
- [x] Testes verdes e build de produção a funcionar.
- [x] README com imagens ilustrativas e instruções completas.
- [x] `situation.md` atualizado para handoff entre agentes.
- [x] CI/CD configurado e documentado.

---

## 15. Fora de âmbito (v1)

- Portal Academy completo (site separado).
- Backoffice/admin próprio; o site liga-se ao admin existente.
- Pagamentos, faturação ou e-commerce.
- Vídeos finais produzidos por IA (o site fica preparado para os receber).
- Traduções validadas por revisores humanos (ficam como rascunho profissional).
- Área de membros.

---

## 16. Pendentes de validação (não inventar)

- Programa 2027: datas, locais, intervenientes, concerto.
- Biografia completa, retrato e citação de Leslie DIBY.
- Cofundadores, conselho e equipa (com acordo escrito).
- Balanço 2026: vencedores, fotos, prémios, imprensa e parceiros.
- Ligações das demos do Agente Studio e endereço do portal Academy.
- Ferramenta de vídeo IA e produção dos planos.
- Fotos e vídeos reais de Elísio.
- Revisão do português por falante angolano; traduções EN/FR finais.
- Contacto de imprensa e dados legais da entidade.
- Data alvo da versão 1.

---

## 17. Política de commits

- Um commit por alteração coerente: feature, correção, conteúdo, estilo, teste, documentação ou infraestrutura.
- Mensagens em `tipo(scope): descrição` (Conventional Commits).
- Sem commits vazios ou gerados apenas para inflacionar o histórico.
- O histórico deve permitir entender a evolução e reverter uma alteração.
- `situation.md` é atualizado em cada marco relevante.

> Meta de volume: ~500 commits significativos ao longo do projeto. O número não substitui a qualidade: cada commit deve ter uma alteração real e uma mensagem compreensível.

---

## 18. Notas para o próximo agente

1. Lê `situation.md` antes de tocar no código.
2. Confirma o estado do `git status` e os últimos commits.
3. Não alteres os ficheiros do dossier em `maquete/`, `marca/`, `conteudos/` ou `tecnico/` sem autorização.
4. Mantém o PT como fonte e atualiza EN/FR em conjunto.
5. Qualquer placeholder deve ser visível e honesto, nunca inventado.
6. Testa com `npm test` e `npm run build` antes de fechar uma tarefa.
7. Atualiza o README e `situation.md` quando uma feature ficar concluída.

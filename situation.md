# Ponto de situação — novo site Africa Builds Tech

> **Para agentes:** lê este ficheiro antes de qualquer alteração. Depois confirma `git status`, `git log --oneline -15` e o estado do build.
> **Última atualização:** 2026-12-11, fase 0 → 1.

---

## 1. Estado geral

| Campo | Valor |
|---|---|
| Fase | 0 — arranque e fundação do repositório |
| Saúde do projeto | 🟢 A arrancar |
| Site em produção | Não (dossier de referência apenas) |
| Repositório | Local, a inicializar |
| App | `site/` (CRA / react-scripts 5.0.1) |
| Node recomendado | 20 LTS (build validado também em Node 26) |
| Package manager | npm |
| Responsável de validação | Leslie DIBY |
| Agente atual | Agente Sites Imersivos |

---

## 2. O que está feito

- [x] Leitura integral do dossier: especificação, maquete, textos, media, marca, técnico.
- [x] `prompt.md` com visão, arquitetura, rotas, stack, design system, requisitos e critérios de aceitação.
- [x] `situation.md` (este ficheiro) criado para handoff entre agentes.
- [x] `.gitignore`, `.editorconfig` e `.nvmrc`.
- [x] Decisão de stack registada: React 18 + CRA (`react-scripts`), GSAP, Lenis, react-router-dom.
- [x] Validação técnica do build CRA em Node 26.

---

## 3. Em curso

- [ ] Inicializar o repositório Git e configurar autor local.
- [ ] Criar o scaffold CRA em `site/`.
- [ ] Copiar logótipos oficiais e fontes Montserrat.
- [ ] Gerar imagens ilustrativas para as histórias e README.
- [ ] Construir o design system e o layout base.

---

## 4. Próximos passos (ordem recomendada)

1. Scaffold `site/` com `package.json`, `public/index.html`, `src/` e dependências.
2. Copiar os 48 logótipos de `marca/logos/` para `site/public/logos/`.
3. Instalar Montserrat self-hosted (400/500/700/800) e licença OFL.
4. Criar tokens, base CSS, layout e componentes de navegação.
5. Implementar abertura assinatura e histórias com GSAP/Lenis.
6. Página inicial com todas as secções da maquete.
7. Páginas internas e rotas em PT/EN/FR.
8. Formulários, cookies, analytics, SEO e `.htaccess`.
9. Testes, performance, acessibilidade e imagens finais do README.
10. CI/CD e documentação de deploy.
11. Atualizar `README.md` com capturas reais e instruções finais.
12. Validação de Leslie e publicação.

---

## 5. Decisões tomadas

| Data | Decisão | Motivo |
|---|---|---|
| 2026-12-11 | App em `site/`, dossier preservado na raiz | Evita mover/alterar ficheiros de referência; deploy claro. |
| 2026-12-11 | CRA manual com `react-scripts@5.0.1` | O inicializador CRA foi descontinuado, mas o build CRA é requisito para cPanel. |
| 2026-12-11 | React 18 + JavaScript puro | Requisito do cliente; compatibilidade com CRA. |
| 2026-12-11 | GSAP + ScrollTrigger + Lenis | Animações imersivas com controlo e boa performance. |
| 2026-12-11 | i18n próprio (PT/EN/FR) | Menos peso e controlo total dos textos. |
| 2026-12-11 | SEO com hook próprio + JSON-LD | Evita dependência extra; metadados por rota. |
| 2026-12-11 | Formulários com endpoint configurável + fallback WhatsApp | Funciona já em alojamento estático; liga ao admin quando o endpoint existir. |
| 2026-12-11 | Imagens IA claramente legendadas | Respeita a regra de não apresentar IA como realidade. |
| 2026-12-11 | Retrato de Leslie como placeholder editorial | Não gerar rostos de pessoas reais; foto real virá de Elísio. |
| 2026-12-11 | Sem preços, sem dados inventados | Regra absoluta do dossier. |

---

## 6. Bloqueios e dependências externas

| Item | Estado | Precisa de |
|---|---|---|
| Acesso ao código e alojamento atuais | ❌ Não recebido | João / Leslie |
| Endpoint dos formulários (admin atual) | ❌ Não recebido | Equipa técnica |
| IDs de analytics (Meta, TikTok, GA) | ❌ Não recebidos | Equipa técnica |
| Portal Academy (URL) | ❌ Não validado | Agente Academy |
| Retrato, biografia e citação de Leslie | ❌ Não recebidos | Leslie / Elísio |
| Fotos e vídeos reais 2026 | ❌ Não recebidos | Elísio |
| Nomes/fichas dos 16 projetos | ❌ Não recebidos | Agente Accelerator |
| Programa 2027 | ❌ Não validado | Leslie |
| Credenciais da VPS / cPanel | ❌ Não recebidas | João |
| Repositório GitHub | ⏳ A criar | João (auth) ou token |

**Importante:** não inventar nenhum destes dados. Usar placeholders explícitos.

---

## 7. Mapa do repositório

```text
.
├── 00-LEIA-ME.md          # dossier original
├── 01-especificacao.html  # especificação original
├── conteudos/             # textos e media do dossier
├── maquete/               # maquete HTML de referência
├── marca/                 # tokens + 48 logótipos
├── tecnico/               # redirects, WhatsApp, checklist
├── docs/images/           # imagens do README (a criar)
├── site/                  # aplicação React/CRA (a criar)
├── .github/workflows/     # CI/CD (a criar)
├── prompt.md              # direção do projeto
├── situation.md           # este ficheiro
└── README.md              # a criar
```

---

## 8. Diário de bordo

### 2026-12-11 — Fase 0

- Dossier lido integralmente.
- `prompt.md` escrito com a arquitetura e os critérios.
- Base do repositório preparada.
- Confirmado que `create-react-app` já não cria projetos; o build CRA foi validado manualmente com `react-scripts@5.0.1` em Node 26.
- Próximo marco: scaffold e design system.

---

## 9. Como validar o estado atual

```bash
git status
git log --oneline -15
cd site && npm test -- --watchAll=false
cd site && npm run build
```

---

## 10. Regras de handoff

1. Atualiza a secção 1, 2, 3 e 8 antes de terminar a sessão.
2. Regista decisões novas na secção 5 e bloqueios na secção 6.
3. Não apagues trabalho de outro agente sem confirmar no histórico.
4. Mantém o dossier original intacto.
5. Cada marco fechado deve ter commit e atualização deste ficheiro.

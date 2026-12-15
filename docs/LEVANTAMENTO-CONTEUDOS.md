# Levantamento: campos em branco e imagens em falta

Data: 15 de dezembro de 2026. Feito no site a correr (as 20 páginas em PT), cruzado com
`conteudos/medias.csv`, `conteudos/prompts-video-ia.md`, `conteudos/textos-pt.md` e `situation.md`.

**Resumo**

| | Quantidade |
|---|---|
| Espaços de vídeo para gerar por IA, já no site | **26** (+ o vídeo de abertura) |
| Espaços para fotos ou vídeos **reais** (nunca IA) | **7** no site (retrato, 5 planos do evento, foto da demo), mais as fotos de equipa, projetos e imprensa |
| Campos de texto em branco (aviso «A integrar») | **16** campos, em 16 páginas |
| Dados técnicos em falta | 3 |

Os prompts dos 26 vídeos e do vídeo de abertura estão escritos (`conteudos/prompts-video-ia.md`) e esperam a validação da Leslie. Falta só a história ABT Desafios, que ainda não tem lugar no site.

---

## 1. Imagens a gerar por IA

Regras do dossier: legenda «Imagens ilustrativas geradas por IA» por baixo de cada
história (o site já a mostra), nenhuma pessoa real nem marca existente, e os personagens
nunca apresentados como clientes reais. Formato: 5 s por plano, sem som, 16:9 (1280×720)
e 9:16 (720×1280), no máximo 1,5 MB por plano, e uma imagem fixa WebP de 150 KB.

### 1.1 Já no site, à espera do vídeo

| Ref. | História | Onde aparece | Planos | Prompt |
|---|---|---|---|---|
| R1–R6 | Restaurante | Início + Studio | 6 | ✅ Escrito, por validar pela Leslie |
| E1–E5 | Empresa (site imersivo) | Studio, separador «Empresa» | 5 | ✅ Escrito, por validar pela Leslie |
| L1–L5 | Loja | Studio, separador «Loja» | 5 | ✅ Escrito a 15/12, por validar pela Leslie |
| H1–H5 | Hotel (site imersivo) | Studio, separador «Hotel» | 5 | ✅ Escrito a 15/12, por validar pela Leslie |
| F01–F05 | O caminho de um jovem | Início + Foundation | 5 | ✅ Escrito a 15/12, por validar pela Leslie |
| M01 | Vídeo de abertura (8 s em loop) | Início, topo | 1 | ✅ Escrito a 15/12, por validar. Hoje mostra um gradiente animado |

Planos de cada história, como aparecem no ecrã:

- **Restaurante:** a dona cozinha uma muamba e a sala está vazia → a equipa ABT mostra-lhe o site no telemóvel → o logótipo novo na fachada, no menu e no telemóvel → uma cliente lê o QR na mesa → o pedido chega à cozinha e ao WhatsApp → à noite, a sala cheia.
- **Empresa:** uma diretora diante de um site antigo → a equipa filma no terreno → o site imersivo ao ritmo do scroll → um parceiro estrangeiro descobre-o num tablet → a diretora apresenta o site à equipa.
- **Loja** e **Hotel:** os textos de cada plano estão em `site/src/i18n/dictionaries/pt-pages.js` (`studio.stories`).
- **Foundation:** um jovem abre a ABT Academy no telemóvel, no bairro → à noite, o certificado no ecrã → apresenta o projeto a um júri → afina o protótipo com um mentor → aperto de mão com o primeiro cliente.

### 1.2 Na lista de media, ainda sem lugar no site

| Ref. | O quê | Origem prevista |
|---|---|---|
| D01–D04 | História ABT Desafios (4 vídeos) | IA. A página Desafios ainda não tem esta história |
| M02 | Mãos de um designer a desenhar um logótipo (bloco Studio) | IA ou Elísio |
| F06 | Mãos a seguir uma aula no telemóvel (página Academy) | IA |
| F08 | Estudantes à volta de uma mesa, post-its e portátil (página Desafios) | IA ou Elísio |

Quando estas imagens existirem, crio os espaços nas páginas.

---

## 2. Fotos e vídeos reais (nunca gerar por IA)

Estes conteúdos mostram pessoas, factos ou resultados reais. Gerá-los por IA seria
inventar. Cada pessoa reconhecível precisa de autorização escrita (Lei n.º 22/11).

| Ref. | O quê | Onde | Quem |
|---|---|---|---|
| A01 | Retrato de Leslie DIBY a trabalhar, luz natural, 4:5 | Início + Sobre nós | Elísio |
| A03 | Foto de cada membro da equipa, a trabalhar | Equipa (pasta `site/equipa-fotos/`) | Elísio |
| A02 | Retratos do conselho | Equipa | Elísio ou os próprios |
| E04 | Percurso do visitante: QR no WhatsApp, chegada, formação IA, projetos em palco, concerto (5 planos) | Início + Evento 2026 | Elísio (ver nota) |
| E01–E03 | Momentos do concerto, um orador no Summit, os 3 vencedores com o júri | Evento | Elísio |
| S07 | Foto de cliente dentro do telemóvel da demo («FOTO DO CLIENTE») | Início + Studio | Agente Studio |
| F07 | Equipa jovem a apresentar o protótipo a um mentor | Accelerator | Elísio, com acordo |
| — | Fotos dos 16 projetos, dos vencedores e da imprensa | Accelerator, Evento 2026, Imprensa | Elísio, com acordo |
| A04 | Vídeo de 30 s da Leslie sobre a missão (opcional) | Sobre nós | Elísio |

**Nota sobre o E04:** as 36 fotos reais da galeria já cobrem três dos cinco planos
(a chegada, os projetos em palco, o palco). Faltam a captura do QR no WhatsApp e uma
foto da formação IA. Só é possível usá-las depois de confirmada a autorização de imagem
das pessoas fotografadas.

---

## 3. Campos de texto em branco

| Página | Campo em falta | Quem fornece |
|---|---|---|
| Início + Sobre nós | Citação de Leslie DIBY | Leslie |
| Sobre nós | Biografia completa de Leslie DIBY | Leslie |
| Equipa | Restantes membros: nome, função, texto, foto, acordo | Leslie |
| Equipa | Conselho: nome, função, organização, acordo escrito | Leslie |
| Studio · Demos | Ligações das demos reais | Agente Studio |
| Studio · Portfólio | Projetos de clientes, com autorização de portfólio | Agente Studio |
| Academy | Endereço do portal (proposto: academy.africabuildstech.ao) | Agente Academy |
| Accelerator | Ficha, nome e foto dos 16 projetos | Agente Accelerator |
| Desafios | Desafios em curso (n.º, empresa, universidade) | Leslie |
| Evento 2026 | Vencedores, prémios, imprensa (balanço validado) | Leslie |
| Evento 2027 | Programa, intervenientes, concerto, datas e locais | Leslie |
| Imprensa | Contacto de imprensa | Leslie |
| Imprensa | Fotografias da 1.ª edição para o kit | Elísio |
| Notícias | Primeiros artigos | Comunicação |
| Privacidade, Termos, Aviso legal | Textos legais em vigor (sem alterações) | Leslie / jurista |
| Parceiros | Logótipos da União Africana e do AMDC (hoje só os nomes): falta renovar a autorização | Leslie |

## 4. Dados técnicos em falta

| O quê | Efeito hoje |
|---|---|
| Endereço (endpoint) dos formulários | Os formulários abrem o WhatsApp em vez de enviar |
| IDs de analytics (Meta, TikTok, GA) | Sem medição de visitas |
| Revisão nativa das traduções EN e FR | Os textos não traduzidos aparecem em português |

---

## Ordem sugerida

1. **Leslie valida** os prompts (27 vídeos, em `conteudos/prompts-video-ia.md`); a produção pode começar logo a seguir.
2. **Produzir os vídeos** e entregar 16:9 + 9:16 com a imagem fixa; o João comprime e integra.
3. **Elísio:** retrato da Leslie, fotos da equipa, e a seleção das fotos do percurso do evento.
4. **Autorizações de imagem** das fotos do evento: sem elas não se publica a galeria nem o percurso.
5. **Textos da Leslie:** citação, biografia, equipa, conselho, contacto de imprensa e textos legais.

# Deploy — cPanel / VPS

O site é um **build estático** (HTML, CSS e JS) gerado pelo Vite. Qualquer alojamento Apache serve, desde que leia o `.htaccess`. Este ficheiro trata o SPA fallback, os redirecionamentos 301, o HTTPS, a cache e os cabeçalhos de segurança.

Há três formas de publicar, da mais recomendada à mais manual:

1. [GitHub Actions por SSH (rsync)](#1-github-actions--ssh-rsync--recomendado)
2. [GitHub Actions por FTPS](#2-github-actions--ftps-cpanel-partilhado)
3. [Manual pelo Gestor de Ficheiros do cPanel](#3-manual-cpanel)

> 🔐 **Segurança:** as credenciais (passwords, chaves privadas, tokens) **nunca** se colam no chat, em issues nem em commits. Guardam-se apenas em **GitHub → Settings → Secrets and variables → Actions**.

---

## 0. Pré-requisitos

- Repositório no GitHub, **privado** (o `prompt.md` contém notas internas).
- Domínio apontado para o servidor e certificado SSL ativo (no cPanel: *SSL/TLS Status* → AutoSSL / Let's Encrypt).
- Apache com `mod_rewrite`. `mod_headers`, `mod_deflate` e `mod_expires` são recomendados.
- Pasta de destino, normalmente `~/public_html` ou `~/public_html/<subpasta>`.

---

## 1. GitHub Actions + SSH (rsync) — recomendado

### 1.1 Criar uma chave de deploy dedicada

No teu computador:

```bash
ssh-keygen -t ed25519 -C "github-deploy-abt" -f abt_deploy -N ""
```

Ficam dois ficheiros: `abt_deploy` (privada) e `abt_deploy.pub` (pública).

### 1.2 Autorizar a chave no servidor

- **cPanel:** *SSH Access* → *Manage SSH Keys* → *Import Key*. Colar o conteúdo de `abt_deploy.pub` e depois clicar em **Authorize**.
- **VPS:** acrescentar o conteúdo de `abt_deploy.pub` a `~/.ssh/authorized_keys` do utilizador que publica.

Testar a ligação: `ssh -i abt_deploy -p 22 utilizador@servidor "echo ok"`.

### 1.3 Segredos no GitHub (*Settings → Secrets and variables → Actions → Secrets*)

| Segredo | Exemplo |
|---|---|
| `VPS_HOST` | `servidor.exemplo.ao` ou IP |
| `VPS_USER` | utilizador cPanel / SSH |
| `VPS_PORT` | `22` (opcional) |
| `VPS_PATH` | `/home/utilizador/public_html` |
| `VPS_SSH_KEY` | conteúdo **completo** de `abt_deploy` (privada) |
| `VPS_KNOWN_HOSTS` | impressão digital do servidor (recomendado, ver abaixo) |

Depois de copiada para o GitHub, a chave privada local pode ser apagada.

`VPS_KNOWN_HOSTS` garante que o deploy só envia o site e a chave para **o seu** servidor, e não para um impostor no caminho. Obtém-se a partir de um computador de confiança com `ssh-keyscan -p 22 servidor.exemplo.ao`; confirme a impressão digital no painel do fornecedor antes de a colar. Sem este segredo, o workflow aceita a chave que o servidor apresentar e mostra um aviso.

### 1.4 Variáveis (*… → Variables*)

| Variável | Valor |
|---|---|
| `DEPLOY_METHOD` | `ssh` |
| `SITE_URL` | `https://africabuildstech.ao` (também ativa o smoke test) |
| `FORM_ENDPOINT` | URL do endpoint dos formulários (opcional) |
| `ACADEMY_URL` | URL do portal Academy, quando estiver validado (opcional) |

### 1.5 Ambiente `production`

Em *Settings → Environments → New environment*, criar `production`. Para que nada seja publicado sem validação, ativar **Required reviewers** e indicar a pessoa que aprova (Leslie ou quem for designado). Cada deploy fica então à espera de aprovação.

### 1.6 O que o workflow faz

1. `npm ci`, testes e `npm run build` com as variáveis acima.
2. Confirma que o `.htaccess` está no build.
3. Guarda um backup do site atual em `~/abt-backups/site-AAAAMMDD-HHMMSS.tgz`, mantendo os 5 mais recentes.
4. Corre `rsync --delete-after` para a pasta de destino. Ficam de fora `.well-known/`, `cgi-bin/` e `.user.ini`.
5. Aplica permissões 755 às pastas e 644 aos ficheiros.
6. Smoke test: `GET /pt` tem de responder 200.

Corre automaticamente em cada push para `main`, ou manualmente em *Actions → Deploy → Run workflow*.

### 1.7 Repor uma versão anterior

```bash
ssh utilizador@servidor
ls -1t ~/abt-backups/
cd ~/public_html && rm -rf ./* && tar -xzf ~/abt-backups/site-AAAAMMDD-HHMMSS.tgz -C .
```

Também se pode fazer *revert* do commit em `main`: o pipeline publica de novo a versão anterior.

---

## 2. GitHub Actions + FTPS (cPanel partilhado)

Para alojamentos sem SSH.

1. No cPanel: *FTP Accounts*. Criar uma conta limitada à pasta do site.
2. Segredos: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_SERVER_DIR` (ex.: `/public_html/`, com barra final).
3. Variável `DEPLOY_METHOD` = `ftp`.

O workflow usa `SamKirkland/FTP-Deploy-Action` com **FTPS** e só envia os ficheiros alterados. Neste modo não há backup automático, por isso convém fazer uma cópia pelo cPanel antes de grandes mudanças.

---

## 3. Manual (cPanel)

```bash
cd site
npm ci
npm run build
```

1. Comprimir o **conteúdo** de `site/build/` num ZIP (os ficheiros, não a pasta).
2. cPanel → *File Manager* → `public_html` → *Upload* → *Extract*.
3. Ativar *Settings → Show Hidden Files* e confirmar que o `.htaccess` lá está.

---

## Verificação depois do deploy

- [ ] `https://dominio/` redireciona para `/pt`.
- [ ] Abrir uma URL interna diretamente (ex.: `/pt/foundation/academy`) e recarregar. Não pode dar 404.
- [ ] `/pt/concurso`, `/pt/formacao` e `/pt/imprensa` redirecionam (301).
- [ ] `http://` passa a `https://`.
- [ ] `/sitemap.xml` e `/robots.txt` respondem.
- [ ] Em modo anónimo: banner de cookies, formulários e botões WhatsApp funcionam.
- [ ] Cabeçalhos de segurança: `curl -sI https://dominio/pt` mostra `content-security-policy`, `strict-transport-security` e `x-frame-options`. Pode confirmar a nota em securityheaders.com.
- [ ] `https://dominio/.git/config`, `https://dominio/.env` e `https://dominio/static/js/main.js.map` respondem 403 ou 404.

## Site numa subpasta

Se o site ficar em `dominio/novo/`:

- Em `site/vite.config.js`, definir `base: '/novo/'`.
- No `.htaccess`, usar `RewriteBase /novo/` e ajustar as regras que começam por `/`.
- O `BrowserRouter` já usa `import.meta.env.BASE_URL` como `basename`, por isso não é preciso mudar o código.

## Automatizar a VPS por API

É possível, desde que exista acesso **autorizado**: SSH, ou a API do fornecedor ou do cPanel (UAPI com token). O caminho seguro é sempre o mesmo. As credenciais vivem nos *Secrets* do GitHub, o pipeline faz o trabalho e cada execução fica registada em *Actions*. Nunca se partilham credenciais em conversa.

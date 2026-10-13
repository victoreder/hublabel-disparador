# HubLabel Disparador — Guia de instalação

O sistema roda num container Docker (modo **tudo em um**). Escolha o cenário da sua VPS:

| Sua VPS | Cenário |
|---------|---------|
| Zerada (nada instalado) | **A — Instalador automático** |
| Já usa **EasyPanel** | **B — EasyPanel** |
| Já usa **Portainer + Traefik** | **C — Portainer** |
| Já tem outro painel/proxy (Coolify, Dokploy, nginx...) | **D — Docker Compose sem proxy** |

## Antes de começar (todos os cenários)

- **E-mail da licença:** o e-mail usado na compra.
- **Supabase:** em *Project Settings → API*, copie a **Project URL**, a **service_role key** e a **anon public key**.
- **Domínio:** crie um registro DNS **tipo A**, por exemplo `app.suaempresa.com.br`, apontando para o IP da VPS.
- **Licença presa ao Supabase:** a licença vale para **uma instalação**. Ela fica presa ao seu Supabase na primeira vez que o sistema sobe. Trocar de VPS mantendo o mesmo Supabase não exige nada.

Depois de instalado:

- **Telas:** `https://SEU-DOMINIO/webhook/login`
- **Webhook Meta:** `https://SEU-DOMINIO/webhook/eventsmeta`
- **Webhook Evolution:** `https://SEU-DOMINIO/webhook/agente-no-whatsapp`

---

## A — VPS zerada (instalador automático)

Requisitos: Ubuntu 22.04+ ou Debian 12+, acesso root e as portas 80 e 443 livres.

1. **DNS:** crie o registro A do domínio do sistema. Se for usar o S3 próprio, crie também um para o S3, por exemplo `s3.suaempresa.com.br`.
2. **Instalação:** acesse a VPS como root e rode:

   ```bash
   curl -fsSL https://LICENCA.SEUDOMINIO.com.br/install.sh | bash
   ```

3. **Perguntas:** responda o que o instalador pedir: domínio, e-mail da licença, Supabase, Evolution (opcional) e S3. Se você não tem S3, responda **S** para ele instalar um MinIO na própria VPS.

O instalador cuida do resto:

- instala o Docker, se faltar;
- sobe o sistema, o Redis, o **Caddy** (HTTPS automático) e, se escolhido, o MinIO;
- no final, mostra os links.

Tudo fica em `/opt/hublabel`.

| Para | Comando |
|------|---------|
| Atualizar | `/opt/hublabel/atualizar.sh` (ou rode o instalador de novo) |
| Ver os logs | `cd /opt/hublabel && docker compose logs -f hublabel` |
| Mudar uma configuração | edite `/opt/hublabel/.env` e rode `cd /opt/hublabel && docker compose up -d` |

---

## B — EasyPanel

1. **Projeto:** crie um projeto, por exemplo `hublabel`.
2. **Redis:** **+ Service → Redis**. Depois de criado, copie a **Internal Connection URL**, algo como `redis://default:SENHA@hublabel_redis:6379`.
3. **App:** **+ Service → App**, com o nome `sistema`.
   - **Source → Docker Image:** `ghcr.io/victoreder/hublabel-disparador:latest`
   - **Deploy → Command:** `node src/all.js`
   - **Environment:** cole e preencha:

     ```env
     NODE_ENV=production
     LICENCA_EMAIL=email-da-compra@exemplo.com
     SUPABASE_URL=https://seu-projeto.supabase.co
     SUPABASE_SERVICE_ROLE_KEY=
     SUPABASE_ANON_KEY=
     BACK_URL=https://app.suaempresa.com.br/webhook
     EVOLUTION_BASE_URL=
     EVOLUTION_API_KEY=
     S3_ENDPOINT=https://s3.suaempresa.com.br
     S3_ACCESS_KEY_ID=
     S3_SECRET_ACCESS_KEY=
     S3_BUCKET=hublabel
     S3_PUBLIC_BASE_URL=https://s3.suaempresa.com.br/hublabel
     REDIS_URL=COLE_A_INTERNAL_URL_DO_REDIS
     ```

   - **Domains:** adicione `app.suaempresa.com.br`, com **HTTPS** ligado e **porta 3090**.
4. **Deploy:** clique em **Deploy**.

Precisa de S3? O EasyPanel tem o template **MinIO**: crie o bucket, deixe-o com leitura pública e use os dados dele nas variáveis `S3_*`.

**Para atualizar:** abra o App e clique em **Deploy** de novo. Ele baixa a versão `latest`.

---

## C — Portainer + Traefik

1. **Stack:** Portainer → **Stacks → Add stack** → cole o arquivo `portainer-stack.example.yml`.
2. **Valores:** troque tudo que está em MAIÚSCULO e use o **mesmo domínio** em `BACK_URL` e no `Host(...)`.
3. **Rede:** se a rede do seu Traefik não se chama `RedeVictor`, troque o nome nos 3 lugares do arquivo.
4. **Deploy:** clique em **Deploy the stack**.

**Para atualizar:** Stack → **Update the stack** com **Re-pull image** marcado.

---

## D — Docker Compose sem proxy (Coolify, Dokploy, nginx...)

1. **Arquivos:** copie para a VPS os arquivos `docker-compose.sem-proxy.yml` e `env.example`. Renomeie o `env.example` para `.env` e preencha.
2. **Subir:**

   ```bash
   docker compose -f docker-compose.sem-proxy.yml up -d
   ```

3. **Proxy:** o sistema fica em `127.0.0.1:3090`. No seu proxy ou painel, aponte o domínio com HTTPS para essa porta.

No **Coolify** ou **Dokploy**, você pode colar o conteúdo do `docker-compose.sem-proxy.yml` como um serviço "Docker Compose", preencher as variáveis na tela e configurar o domínio apontando para a porta **3090**.

**Para atualizar:**

```bash
docker compose -f docker-compose.sem-proxy.yml pull && docker compose -f docker-compose.sem-proxy.yml up -d
```

---

## Problemas comuns

| Mensagem no log | O que fazer |
|-----------------|-------------|
| `defina LICENCA_EMAIL` | Faltou a variável `LICENCA_EMAIL`. |
| `e-mail sem licença cadastrada` | Use exatamente o e-mail da compra. Se estiver certo, fale com o suporte. |
| `licença já ativada em outra instalação` | A licença está em uso com outro Supabase. Fale com o suporte para transferir. |
| `licença suspensa` / `revogada` / `expirada` | Fale com o suporte. |
| `Servidor de licenças indisponível` | A VPS precisa de acesso à internet (HTTPS de saída). O sistema tenta de novo sozinho. |
| `Variável de ambiente obrigatória ausente: X` | Preencha a variável X. |
| Site sem HTTPS logo após instalar | Confira o registro DNS tipo A e aguarde 1 a 2 minutos. |

> Rode **apenas uma** instalação por Supabase. Duas instalações ligadas ao mesmo banco disparam as mensagens em dobro.

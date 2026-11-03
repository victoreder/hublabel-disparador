# HubLabel — Disparador Meta (API Oficial)

Worker Node.js que consome a fila `SAAS_Detalhes_Disparos` e envia mensagens via WhatsApp Cloud API (Graph API v25).

## O que faz

- Processa apenas conexões com `apiOficial = true`
- Envia **templates** (texto, mídia, botões)
- Ignora `dataEnvio` do detalhe — dispara o mais rápido possível
- Respeita apenas `DataAgendamento` do disparo para **início** da campanha (janela de 24h)
- `StatusDisparo`, `TipoDisparo` e status inativos: comparação **case insensitive**
- Para imediatamente se `StatusDisparo` for `Pausado`, `Cancelado` ou `Finalizado`
- Processa apenas disparos com `TipoDisparo = apioficial`
- Intervalo padrão de **2 segundos** entre envios (`SEND_INTERVAL_MS`)

## Variáveis de ambiente

| Variável | Obrigatória | Padrão | Descrição |
|----------|-------------|--------|-----------|
| `SUPABASE_URL` | Sim | — | URL do projeto Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Sim | — | **service_role** legada (`eyJ...`) ou **secret key** nova (`sb_secret_...`) |
| `META_GRAPH_API_VERSION` | Não | `v25.0` | Versão da Graph API |
| `PORT` | Não | `3080` | Porta do `/health` |
| `SEND_INTERVAL_MS` | Não | `2000` | Pausa entre envios |
| `POLL_IDLE_MS` | Não | `2000` | Pausa quando fila vazia |
| `MAX_RETRIES` | Não | `3` | Retentativas em erro transitório |

## Contrato das tabelas

### `SAAS_Detalhes_Disparos`

| Coluna | Uso |
|--------|-----|
| `Mensagem` | ID (`SAAS_Templates_Meta.id`) |
| `KeyRedis` | URL pública da mídia (header), quando o template tiver mídia |
| `idConexao` | Conexão API Oficial |
| `idContato` | Telefone via `SAAS_Contatos` |
| `Status` | `pending` → `processing` → `sent` / `failed` |

> Variáveis do template **não** vão no `Payload` do detalhe. O worker lê sempre de `SAAS_Templates_Meta`.

### `SAAS_Templates_Meta` — `variaveisCampos`

Fonte: `componentes.variaveisCampos` (prioridade) ou coluna `variaveisCampos`.

```json
{
  "componentes": [ /* array da Meta */ ],
  "variaveisCampos": {
    "body": { "1": "nome", "2": 6 },
    "header": {},
    "buttons": [{ "index": 0, "fieldId": "email" }]
  }
}
```

- `"1": "nome"` ou `"email"` → campo padrão de `SAAS_Contatos` (colunas `nome`, `email`)
- `"2": 6` → campo personalizado **id 6** (`SAAS_Valores_Campos_Personalizados`)
- Botões: `fieldId`, `campoId` ou `campoPadrao` aceitam id numérico ou `"nome"` / `"email"`

Mídia do header: URL em `KeyRedis` do detalhe (por contato/campanha).

### Chat (SAAS_Mensagens)

Após envio com sucesso, o worker grava a mensagem no chat via `f_meta_salvar_mensagem_chat`:
- Vincula à conversa do telefone + conexão
- Texto: body do template com variáveis resolvidas (+ header texto e footer)
- `arquivoUrl`: `KeyRedis` quando o template tem header de mídia
- `tipoMensagem`: `conversation` (só texto) ou `imageMessage` / `videoMessage` / `audioMessage` / `documentMessage`

### Telefone BR (nono dígito)

O worker escolhe **um** formato antes de enviar (não dispara com e sem 9):

| Tipo | Exemplo cadastro | Envia como |
|------|------------------|------------|
| Celular sem 9 | `554884549300` | `5548984549300` |
| Fixo | `554840423710` | `554840423710` |
| Fixo com 9 a mais | `5548940423710` | `554840423710` (remove o 9) |

Fixo = número local (após DDD) começa com **2, 3, 4 ou 5**.

Só tenta a variante alternativa se a **Meta rejeitar** o número (erro 400), nunca quando retorna sucesso.

### Retry via webhook (131026 — Message undeliverable)

Quando a Meta aceita o envio (`200` + `sent`) mas depois informa **failed** no webhook (`eventsmeta` → `f_meta_processar_evento`):

1. Localiza o detalhe pelo `wamid` em `respostaHttp.messages[0].id`
2. Volta `Status` de `sent` → `pending`
3. Grava `_phoneOverride` com o telefone alternativo (insere ou remove o 9)
4. O disparador reenvia usando só esse número
5. Se falhar de novo, marca `failed` definitivo (máximo **1 retry** por contato)

Campos em `respostaHttp`: `_webhookPhoneRetry`, `_phoneOverride`, `_phoneUsedBeforeRetry`, `_phoneUsed` (após novo envio).

## Rodar local

```bash
cp .env.example .env
# edite .env

npm install
npm run build:web   # telas em Vue (opcional: sem ele as telas saem do HTML antigo)
npm start
```

Health: `http://localhost:3080/health`

## Imagem Docker e licenciamento

```
ghcr.io/victoreder/hublabel-disparador:latest
```

Atualizada automaticamente a cada push na `main`. O **repositório é privado**. O **package da imagem é
público**, mas a imagem contém só o código empacotado e ofuscado, e não roda sem licença válida
(`LICENCA_EMAIL` nas variáveis da stack).

- Guia do vendedor (setup, criar/revogar/transferir licenças): [`docs/LICENCIAMENTO.md`](docs/LICENCIAMENTO.md)
- Guia de instalação para o cliente (VPS zerada, EasyPanel, Portainer, sem proxy): [`docs/INSTALACAO-CLIENTE.md`](docs/INSTALACAO-CLIENTE.md)
- Modo **tudo em um** (recomendado): `node src/all.js` roda Meta + Evolution/UazAPI + inbound num só container.
  Os serviços separados (`src/index.js`, `src/workers/evolution.js`, `src/inbound.js`) continuam disponíveis.
- Servidor de licenças: [`license-server/`](license-server/)

### Env de licença (obrigatórias na imagem distribuída)

| Variável | Descrição |
|----------|-----------|
| `LICENCA_EMAIL` | E-mail da compra |

Rodando do fonte (`npm start`, `npm test`) a licença não é exigida.

## Docker (build local)

O build precisa da chave pública e da URL do servidor de licenças (ver `docs/LICENCIAMENTO.md`):

```bash
docker build \
  --build-arg LICENSE_PUBLIC_KEY="..." \
  --build-arg LICENSE_SERVER_URL="https://licenca.seudominio" \
  -t hublabel-disparador-meta .
docker run -d --name disparador-meta --env-file .env -p 3080:3080 hublabel-disparador-meta
```

## Retentativas

- **429 / 5xx / timeout**: até 3 tentativas com backoff
- **401 / 403 / 400**: falha imediata (`failed`)

---

## Disparador Evolution (Individual + Grupos)

Worker separado na mesma imagem — **não** mexe em `apioficial`.

| Comando | Descrição |
|---------|-----------|
| `npm run start:evolution` | Cron a cada **1 min**, busca `dataEnvio` na janela e envia via Evolution |
| `npm start` | Disparador Meta (acima) |

### Env extra (Evolution)

| Variável | Obrigatória | Descrição |
|----------|-------------|-----------|
| `EVOLUTION_BASE_URL` | Sim | URL base da Evolution (sem barra final) |
| `EVOLUTION_API_KEY` | Sim | API key global enviada no header `apikey` |

### Docker (Evolution)

```bash
docker run -d --name disparador-evolution --env-file .env \
  ghcr.io/victoreder/hublabel-disparador:latest \
  node src/workers/evolution.js
```

Ou `docker compose up -d` (sobe Meta + Evolution).

---

## Telas e ações (antes no n8n)

O serviço `disparador-inbound` (`node src/inbound.js`) serve **todas as telas** do sistema e as **ações** que antes rodavam no workflow n8n `[SAAS] HUBLABEL` — nas mesmas URLs (`BACK_URL/<slug>`, ex.: `https://webhook2.victoreder.com.br/webhook/login`).

### Telas

- HTML em `public/pages/<slug>.html` → `GET BACK_URL/<slug>` (25 telas + `pv.html`, padrão da página de vendas).
- Valores por cliente viram placeholders preenchidos ao servir: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `BACK_URL` e `EVOLUTION_BASE_URL` vêm da stack.
- **White-label** (nome, cor, telefone de suporte, logo, favicon) vem da tabela `SAAS_Personalizacao` e é aplicado no servidor — a tela já chega personalizada, sem piscar. A aba *Personalização* do admin grava nela (`POST /personalizar-saas`). Vídeos continuam em `SAAS_VideosAjuda`.
- Para reextrair as telas de um export do n8n: `npm run extrair-telas -- caminho/do/workflow.json`.

### Telas em Vue (`web/`)

As telas foram migradas do HTML de `public/pages` para **Vue 3** (build com Vite), sem mudar o visual nem o comportamento:

- Código em `web/`:
  - `web/telas/<slug>/`: uma pasta por tela — `index.html` (cabeçalho), `main.js` (ordem de carga), `Tela.vue` (marcação), `estilo.css`, `logica/*.js` (o código da tela, um arquivo por `<script>` do HTML antigo) e, nas que usavam o Tailwind do CDN, `tailwind.config.cjs` + `tailwind.css`;
  - `web/componentes/`: `AppSidebar.vue` (menu lateral, antes copiado em 18 telas) e `MenuMobile.vue`;
  - `web/nucleo/`: Supabase (o mesmo supabase-js 2.95.0 com cache de sessão), funções do menu e cookies que eram iguais em várias telas, Chart.js e a ponte com o código antigo (`legado.js`).
- `npm run build:web` (`web/build.mjs`) gera `public/app/` (fora do git; o Dockerfile faz o build na imagem): o build do navegador e, para cada tela, a marcação do `Tela.vue` renderizada uma vez (Vue SSR) e gravada pronta no `index.html`. O navegador lê a tela como lia o HTML antigo, sem montar a marcação em JavaScript; as telas que vieram do HTML nem carregam o Vue no navegador, e a que tem estado reativo hidrata (`hidratarTela`). Supabase, Chart.js e o núcleo saem em arquivos próprios, que o navegador guarda e reaproveita entre as telas. Uma tela com build em `public/app/telas/<slug>/index.html` é servida no lugar de `public/pages/<slug>.html`, com o mesmo tratamento (placeholders `__HUB_*__`, sessão, troca de senha, aviso de atualização). Os JS/CSS do build também levam os placeholders: saem em `BACK_URL/app/<versão>/assets/...`, com a versão mudando junto com a personalização, e cache de 1 ano.
- **Plano B:** o HTML antigo continua no repositório. `TELAS_VUE=0` na stack volta todas as telas para ele; `TELAS_VUE_DESLIGADAS=chat,crm` volta só as listadas; `?legado=1` no endereço abre o HTML antigo só naquela visita. Sem o build (rodando do código-fonte sem `npm run build:web`) tudo sai do HTML antigo.
- Enquanto o plano B existir, correção numa tela vale para as duas versões (a de `web/` e a de `public/pages`).
- **Como o código antigo roda no Vue:** a marcação da tela é o template do `Tela.vue` (estática: vira HTML no build e o código da tela mexe no DOM como antes). Cada `<script>` virou um módulo em `logica/`, executado na mesma ordem do HTML. O que o script deixava global (funções chamadas por `onclick="..."`, variáveis usadas por outros scripts) continua no `window` por `exporNoWindow` (`web/nucleo/legado.js`). A tela de promover o primeiro super admin (`asnn883b28d23dmifbudom`) já está reescrita em Vue "de verdade" (estado reativo, sem `getElementById`): é o modelo para ir convertendo as outras aos poucos.
- `scripts/migrar-tela-vue.mjs <slug>` gera a pasta da tela a partir do HTML antigo e lista o que revisar (usado na migração).
- Teste A/B no Chromium, HTML antigo × Vue (`npm run test:telas -- --vue [telas...]`, faz o build antes): erros de JS, texto, screenshot e chamadas ao banco têm que ser iguais. Modos extras: `--mobile` (celular, com o menu aberto), `--explorar` (clica um por um nos botões/abas/itens da tela e compara chamadas, erros, texto e URL a cada clique), `--menu` (navega por cada item do menu lateral). Diferenças de propósito ficam em `DIFERENCAS_ACEITAS` em `test/telas/comparar.mjs`, com o motivo. `--medir` compara o tempo de abertura (`MEDIR_N=5` repete a volta à tela e usa a mediana).

### Desempenho das telas

O HTML em `public/pages` fica como está; a otimização acontece ao servir (`src/inbound/paginas/otimizar.js`):

- `<script>`/`<style>` grandes viram arquivos `BACK_URL/assets/<hash>.js|css`, minificados e com cache de 1 ano no navegador. Na troca de tela o código já está baixado e compilado; o HTML (que sempre revalida) fica pequeno. Respostas em brotli/gzip.
- Bibliotecas que vinham de CDN são servidas daqui, nas mesmas versões (`public/vendor`, gerado por `npm run build:telas`): supabase-js 2.95.0 (num arquivo só, em vez de vários módulos em cascata do jsdelivr) e Chart.js 3.9.1. Alpine.js e marked, carregados e nunca usados, saem.
- `cdn.tailwindcss.com` (compilava o CSS no navegador a cada carregamento e a cada mudança de classe) vira CSS compilado no servidor com a mesma config da tela e a cor da personalização.
- `auth.getUser()` (ida ao servidor de Auth) fica guardado por 60 s por token: as telas chamavam de 3 a 8 vezes ao abrir.
- **Contexto da sessão** (`src/inbound/paginas/supabaseTelas.js`): toda tela pergunta, em cascata, quem é o usuário, a conta, o plano e o menu antes do conteúdo. As leituras de `SAAS_Usuarios` (do usuário logado), `SAAS_Contas`, `SAAS_Planos` e `vw_Contas_Com_Plano` (pelo `id`, sem contagens ao vivo como `total_*`/`tokens` nem `select=*`), e o `auth/v1/user`, ficam guardadas por 60 s no `sessionStorage` da aba, por usuário: ao trocar de tela a tela já começa pelo conteúdo. Leituras iguais ao mesmo tempo viram uma. Qualquer escrita pelo cliente (tabela ou RPC que não seja `get_`/`obter_`) e logout limpam o cache; o painel admin não usa. **Consequência:** mudança de plano ou bloqueio da conta leva até 60 s para aparecer nas telas.
- CRM, crm-etapas, disparos e contatos buscam a lista/métricas junto com a checagem de plano, e não depois dela.
- Passar o mouse num item do menu já pré-carrega a próxima tela.
- `TELAS_OTIMIZAR=0` na stack desliga tudo isso e serve as telas exatamente como estão no repositório.

**Teste A/B das telas** (`npm run test:telas`): abre cada tela no Chromium com um Supabase simulado (banco + Realtime), servida do jeito antigo e do jeito otimizado, e compara erros de JavaScript, texto, screenshot e chamadas ao banco. `npm run test:telas -- --base=HEAD chat` compara com as telas de um commit (útil ao mexer no HTML). `npm run test:telas -- --cascata [--detalhe] crm` conta as idas ao banco em sequência (100 ms cada) na abertura da tela, direto e vindo do dashboard. Inclui cenários: abrir conversa, rajada de mensagens pelo Realtime, troca de aba e busca no chat, e troca de aba do admin durante o carregamento. Com `TELAS_RPCS_SETUP=1` o banco simulado responde as funções do setup usadas pelo chat (`get_chat_lista`, `get_chat_latest_messages`); sem ela, simula uma instalação que ainda não rodou o SQL novo.

**Chat e banco:** com a função `get_chat_lista` (SQL do setup) a lista do chat — página, contagens das abas, última mensagem e prévias de etiquetas/CRM/foto — vem numa chamada só, respeitando a RLS (membro vê as conversas dele, as do setor dele sem atendente e as sem setor e sem atendente). Sem a função, a tela usa as consultas separadas de antes.

**Banco:** o schema (tabelas, RLS, funções e índices) vem do [`criar-tabelas.sql` do setup](https://raw.githubusercontent.com/victoreder/setup-hublabel/main/sql/criar-tabelas.sql). `scripts/otimizacao-telas-indices.sql` tem dois índices opcionais que ainda não estão lá (busca por telefone e lista de contatos).

### Ações

| Rota (POST) | O que faz |
|---|---|
| `/uploadmedia` | Upload de mídia para o S3 → `{ link }` |
| `/usuario-gratis` | Cadastro grátis (plano `PLANO_GRATIS_ID`, `PLANO_GRATIS_DIAS` dias) |
| `/criar-usuario` | Admin cria cliente (plano e vencimento informados) |
| `/adicionar-usuario` | Adiciona membro na conta |
| `/excluir-conta` | Remove o usuário do Supabase Auth |
| `/testar-openai`, `/criar-instrucao`, `/gerarmensagem-ia` | IA (chave em `SAAS_Config_IA`) |
| `/sincronizar-supabase`, `/email-supabase` | SMTP / e-mail de reset no Auth do Supabase (via PAT) |
| `/enviar-teste-email` | Teste de SMTP |
| `/enviar-template` | Envia template da API Oficial pelo chat/CRM |
| `/pixel-meta/status`, `/pixel-meta/salvar`, `/pixel-meta/enviar-evento` | Pixel da Meta da conta (ver abaixo) |
| `/token?id=` | Webhook de leads (`SAAS_Webhook`): teste salva payload; ativo cria contato e manda a mensagem padrão |
| `/integracao?id=` | Gateway de pagamento (`SAAS_IntegracaoPagamento`): cria/renova usuário e envia boas-vindas |
| `/criar-pv`, `/personalizar-pv`, `/personalizar-pagina`, `GET /buscar-pv`, `GET /pv` | Página de vendas (`SAAS_PaginaVendas`) |

### Pixel da Meta (API de Conversões)

- **Configurações > Pixel**: o admin da conta cadastra o ID do pixel e o token da API de Conversões (testados na Meta antes de salvar; o token fica em `SAAS_Contas_Pixel_Meta`, só `service_role`, e a tela vê só o final). Opcional: código de evento de teste, evento/moeda da venda e se a venda do CRM é enviada.
- **Venda no CRM**: card que entra numa etapa do tipo `venda` (de qualquer lugar: Kanban, chat, contatos, agente IA) é enfileirado em `SAAS_Pixel_Eventos` pelo trigger `trg_cards_pixel_venda` do SQL do setup. O inbound processa a fila a cada 15 s e envia 1 min depois da movimentação, com o valor atual do card; se o card sair da etapa de venda antes disso, o evento é descartado. Erro 429/5xx tenta de novo (até 5 vezes).
- **Chat**: nos detalhes da conversa, o botão *Pixel* (aparece só com pixel ativo) envia o evento escolhido (Purchase, Lead, Schedule...), com valor opcional.
- Telefone, e-mail, nome e id do contato vão com hash SHA-256; `event_id` único por evento (deduplicação na Meta). Os últimos 15 eventos aparecem na aba Pixel.

### Custos da API Oficial (`src/inbound/meta/custos.js`)

Regras da Meta (cobrança por mensagem, desde 07/2025; mudanças de 01/10/2026):

- Só mensagem **entregue** é cobrada; mensagem com erro (ou nunca entregue) não conta.
- Cada template é cobrado (não há mais agrupamento por conversa de 24h): 3 templates para o mesmo contato no mesmo dia = 3 cobranças.
- Marketing e autenticação são sempre cobrados; utilidade também é cobrada dentro da janela de atendimento (desde 01/10/2026).
- Serviço (mensagem livre na janela de 24h): **1.000 grátis por número por mês**, cobrança a partir da 1.001ª.
- Contato que veio de anúncio Clique para WhatsApp: tudo grátis por até 7 dias.

Como o sistema conta:

- **Conexões > Custos** (`POST /meta-custos`): quantidades e custo do `pricing_analytics` da Meta (por número/período, na moeda da conta), em US$ e R$ (a outra moeda pela cotação). Se a Meta não devolver custo (ex.: conta na linha de crédito de um parceiro), estima pela tabela de preços. Mostra também o saldo das 1.000 mensagens de serviço grátis do mês.
- **Detalhes do disparo** (`POST /meta-custos-disparo`): custo da campanha. O worker registra cada template enviado em `SAAS_Meta_Cobrancas` (com disparo/detalhe) e o webhook de status completa com o objeto `pricing` da Meta (`billable`, `category`, `type`). Valor = templates cobrados × tabela de preços.
- Tabela de preços (destinatário +55, vigente desde 01/10/2026) no código; override com `META_PRECOS_JSON` (`{"USD":{"marketing":0.0625,...},"BRL":{...}}`).
- Cotação US$→R$: AwesomeAPI (cache de 6h); `META_COTACAO_USD_BRL` fixa um valor. Sem rede, usa a razão entre as tabelas da Meta.
- `META_CUSTOS_LIMITE_MINUTO` (padrão 20): consultas por usuário por minuto.

### Segurança das ações

As telas recebem um script (injetado pelo servidor) que manda o token da sessão do Supabase no header `X-Hub-Session` em toda chamada às rotas protegidas. O servidor valida o token no Supabase Auth e confere o usuário em `SAAS_Usuarios`. A lista fica em `ROTAS_PROTEGIDAS` (`src/inbound/auth/autenticar.js`):

| Nível | Rotas |
|---|---|
| Super admin (`super_admin = true`) | `/criar-usuario`, `/excluir-conta`, `/personalizar-saas`, `/criar-pv`, `/personalizar-pv`, `/personalizar-pagina`, `/sincronizar-supabase`, `/email-supabase`, `/alterar-credencial-smtp` |
| Admin da conta (`funcao = 'admin'`) | `/adicionar-usuario` — o membro entra sempre na conta de quem está logado; `/pixel-meta/salvar` |
| Usuário logado, conta ativa | `/uploadmedia`, `/gerarmensagem-ia`, `/criar-instrucao`, `/testar-openai`, `/enviar-teste-email`, `/enviar-template` (só conexão/contato da própria conta), `/inserir-conhecimento`, `/pixel-meta/status`, `/pixel-meta/enviar-evento` (só conversa da própria conta) |
| Público | telas, `/pv`, `/buscar-pv`, `/usuario-gratis` (limite por IP; `CADASTRO_GRATIS_ATIVO=false` desliga), `/token` e `/integracao` (id secreto na URL + limite por IP) |

Integrações externas sem tela podem chamar as rotas protegidas com o header `x-api-key: <HUB_API_KEY>` (vale como super admin).

### Proteções contra ataque e sobrecarga (`src/inbound/seguranca/`)

| Camada | Como funciona |
|---|---|
| **Login com bloqueio** | A tela de login autentica por `POST /auth/login` (o servidor fala com o Supabase). 5 senhas erradas para o mesmo e-mail em 15 min bloqueiam o e-mail por 15 min; no máximo 10 tentativas por IP/min. |
| **Jail ("fail2ban")** | Comportamento suspeito soma pontos por IP: varredura (`/.env`, `/wp-login.php`...), login errado, sessão inválida, usuário comum tentando rota de admin, `x-api-key` errada, id de webhook inexistente, 404 e limite estourado. 30 pontos em 10 min = IP banido por 60 min (403 em tudo). |
| **Limites** | Global de 300 req/min por IP; IA 10/min por usuário; upload 30/min por usuário; teste de e-mail 20/h; cadastro grátis 5/h por IP; `/token` e `/integracao` 120/min por IP. |
| **Sobrecarga** | Rotas pesadas têm teto de execuções simultâneas (IA 4, página de vendas 1, upload 3) com fila curta → 503. Se o event loop engasgar (>250 ms), o que não é essencial recebe 503 e os webhooks da Meta/Evolution continuam sendo atendidos. Upload até 50 MB, JSON até 5 MB, timeout de requisição 120 s. |
| **Cabeçalhos/CORS** | HSTS, `nosniff`, anti-clickjacking (telas não podem ser embutidas em outro site), CORS só para o próprio domínio (`CORS_ORIGENS` para extras), erro interno sem detalhes. |

Contadores e bans ficam no Redis (`REDIS_URL`), valendo entre réplicas e após restart; sem Redis, em memória. A rede interna (Docker) e `SEGURANCA_IPS_LIBERADOS` nunca são limitados nem banidos. Webhooks da Meta/Evolution ficam fora do limite global.

> `public/pages/login.html` foi alterada depois da extração (login via `/auth/login`). Se reextrair as telas do n8n, refaça essa alteração.

### Implantação

1. Rodar `scripts/migracao-n8n-telas-acoes.sql` no SQL Editor do Supabase (uma vez).
2. Na stack, adicionar `SUPABASE_ANON_KEY` ao `disparador-inbound` e apontar o domínio inteiro para ele (veja `portainer-stack.example.yml` — um único router `Host(...)`, sem StripPrefix).
3. Remover o router do n8n desse domínio (senão os dois disputam o mesmo `Host`).

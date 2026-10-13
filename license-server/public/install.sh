#!/usr/bin/env bash
# HubLabel Disparador — instalação em VPS zerada (Ubuntu/Debian).
# Instala Docker (se faltar) e sobe: sistema (modo tudo em um) + Redis + Caddy (HTTPS automático)
# e, opcionalmente, MinIO (S3 próprio para as mídias).
#
# Uso (como root):  curl -fsSL https://SEU-SERVIDOR-DE-LICENCAS/install.sh | bash
# Rodar de novo atualiza a instalação existente mantendo as configurações.

set -euo pipefail

DIR="${HUBLABEL_DIR:-/opt/hublabel}"
IMAGE=ghcr.io/victoreder/hublabel-disparador:latest
# Preenchido pelo servidor de licenças ao entregar o script (o próprio endereço dele).
LICENCA_SERVIDOR="${LICENCA_SERVIDOR:-__LICENCA_SERVIDOR__}"

cor() { printf '\033[%sm%s\033[0m\n' "$1" "$2"; }
info() { cor "1;34" "==> $*"; }
ok() { cor "1;32" "✔ $*"; }
aviso() { cor "1;33" "! $*"; }
erro() { cor "1;31" "✘ $*"; exit 1; }

# Lê do terminal mesmo quando o script vem por "curl | bash" (stdin é o próprio script).
TTY=/dev/tty
{ : </dev/tty; } 2>/dev/null || TTY=/dev/stdin

perguntar() {
  local var="$1" texto="$2" padrao="${3:-}" segredo="${4:-}" valor=""
  while :; do
    if [ "$padrao" = "-" ]; then printf '%s (opcional): ' "$texto" >&2
    elif [ -n "$padrao" ]; then printf '%s [%s]: ' "$texto" "$padrao" >&2
    else printf '%s: ' "$texto" >&2; fi
    if [ -n "$segredo" ]; then IFS= read -rs valor <"$TTY"; echo >&2; else IFS= read -r valor <"$TTY"; fi
    valor="${valor:-$padrao}"
    valor="$(printf '%s' "$valor" | tr -d '\r' | sed 's/^[[:space:]]*//;s/[[:space:]]*$//')"
    if [ -n "$valor" ] || [ "$padrao" = "-" ]; then break; fi
    aviso "Campo obrigatório."
  done
  [ "$valor" = "-" ] && valor=""
  printf -v "$var" '%s' "$valor"
}

sim() { # sim "pergunta" S|N(padrão)
  local resp padrao="${2:-N}"
  printf '%s (%s): ' "$1" "$([ "$padrao" = S ] && echo 'S/n' || echo 's/N')" >&2
  IFS= read -r resp <"$TTY"
  resp="${resp:-$padrao}"
  [[ "$resp" =~ ^[sSyY] ]]
}

aleatorio() { head -c 24 /dev/urandom | od -An -tx1 | tr -d ' \n'; }

# Nenhuma falha silenciosa: se algo inesperado falhar, mostra onde.
trap 'cor "1;31" "✘ O instalador parou na linha $LINENO (comando: $BASH_COMMAND). Envie esta mensagem ao suporte."' ERR

[ "$(id -u)" -eq 0 ] || erro "Rode como root (sudo -i)."

cor "1;36" "
  HubLabel Disparador — instalação
"

# ---------------------------------------------------------------- reinstalação / atualização
if [ -f "$DIR/.env" ] && [ -f "$DIR/docker-compose.yml" ]; then
  if sim "Já existe uma instalação em $DIR. Atualizar para a versão mais nova mantendo as configurações?" S; then
    cd "$DIR"
    docker compose pull
    docker compose up -d --remove-orphans
    ok "Atualizado. Logs: cd $DIR && docker compose logs -f hublabel"
    exit 0
  fi
  sim "Reconfigurar do zero? (as configurações atuais serão substituídas; dados do Redis/MinIO ficam)" N || exit 0
fi

# ---------------------------------------------------------------- Docker
if ! command -v docker >/dev/null 2>&1; then
  info "Instalando Docker..."
  command -v curl >/dev/null 2>&1 || { apt-get update -qq && apt-get install -y -qq curl; }
  curl -fsSL https://get.docker.com | sh
fi
if ! docker compose version >/dev/null 2>&1; then
  info "Instalando Docker Compose..."
  (apt-get update -qq && apt-get install -y -qq docker-compose-plugin) || erro "Não consegui instalar o Docker Compose."
fi
systemctl enable --now docker >/dev/null 2>&1 || true
ok "Docker pronto."

# ---------------------------------------------------------------- portas 80/443
if ss -ltnH 2>/dev/null | awk '{print $4}' | grep -Eq '[:.](80|443)$'; then
  if ! docker compose -f "$DIR/docker-compose.yml" ps 2>/dev/null | grep -q caddy; then
    erro "As portas 80/443 já estão em uso (EasyPanel, Portainer/Traefik, nginx...).
  Este instalador é para VPS zerada. Use o guia do painel que já roda nesta VPS."
  fi
fi

# ---------------------------------------------------------------- perguntas
echo
info "Responda as perguntas abaixo (Enter aceita o valor entre colchetes)."
echo
perguntar DOMINIO "Domínio do sistema (ex.: app.suaempresa.com.br)"
DOMINIO="${DOMINIO#http://}"; DOMINIO="${DOMINIO#https://}"; DOMINIO="${DOMINIO%%/*}"
perguntar LICENCA_EMAIL "E-mail da licença (o e-mail usado na compra)"
echo
info "Supabase (Project Settings → API)"
perguntar SUPABASE_URL "Project URL (https://xxxx.supabase.co)"
perguntar SUPABASE_SERVICE_ROLE_KEY "service_role key" "" segredo
perguntar SUPABASE_ANON_KEY "anon public key" "" segredo
echo
info "Evolution API (Enter para pular se usa só Meta/UazAPI)"
perguntar EVOLUTION_BASE_URL "URL da Evolution" "-"
EVOLUTION_API_KEY=""
[ -n "$EVOLUTION_BASE_URL" ] && perguntar EVOLUTION_API_KEY "API key global da Evolution" "" segredo

echo
info "Armazenamento de mídias (S3)"
USAR_MINIO=0
if sim "Instalar um S3 próprio nesta VPS (MinIO)? Responda N se já tem S3/MinIO." S; then
  USAR_MINIO=1
  RAIZ="${DOMINIO#*.}"
  perguntar S3_DOMINIO "Domínio do S3 (aponte o DNS para esta VPS também)" "s3.$RAIZ"
  S3_DOMINIO="${S3_DOMINIO#https://}"; S3_DOMINIO="${S3_DOMINIO%%/*}"
  S3_BUCKET=hublabel
  MINIO_USER="hublabel"
  MINIO_PASS="$(aleatorio)"
  S3_ENDPOINT="http://minio:9000"
  S3_ACCESS_KEY_ID="$MINIO_USER"
  S3_SECRET_ACCESS_KEY="$MINIO_PASS"
  S3_PUBLIC_BASE_URL="https://$S3_DOMINIO/$S3_BUCKET"
else
  perguntar S3_ENDPOINT "Endpoint do S3 (ex.: https://s3.seudominio.com.br)"
  perguntar S3_ACCESS_KEY_ID "Access key"
  perguntar S3_SECRET_ACCESS_KEY "Secret key" "" segredo
  perguntar S3_BUCKET "Bucket"
  perguntar S3_PUBLIC_BASE_URL "URL pública do bucket" "${S3_ENDPOINT%/}/$S3_BUCKET"
fi

# ---------------------------------------------------------------- DNS
# Consulta um DNS público (Google) para não depender do cache do DNS desta VPS,
# que pode guardar o "não encontrado" de uma consulta feita antes do registro propagar.
resolver_ip() {
  local ip
  ip="$(curl -fsS --max-time 6 "https://dns.google/resolve?name=$1&type=A" 2>/dev/null \
    | grep -oE '"data":"[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+"' | head -1 | cut -d'"' -f4)" || true
  [ -n "$ip" ] || ip="$(getent ahostsv4 "$1" 2>/dev/null | awk 'NR==1{print $1}')" || true
  printf '%s' "$ip"
}

IP_VPS="$(curl -fsS4 --max-time 5 https://api.ipify.org 2>/dev/null || true)"
for d in "$DOMINIO" ${S3_DOMINIO:+"$S3_DOMINIO"}; do
  while :; do
    IP_DNS="$(resolver_ip "$d")"
    if [ -z "$IP_VPS" ] || [ "$IP_DNS" = "$IP_VPS" ]; then
      ok "DNS de $d → ${IP_DNS:-?}"
      break
    fi
    aviso "O domínio $d aponta para '${IP_DNS:-nada}', mas esta VPS é $IP_VPS."
    aviso "Confira o registro DNS tipo A. Se usa Cloudflare, deixe a nuvem cinza (sem proxy) para o HTTPS funcionar."
    printf 'Enter = verificar de novo · c = continuar assim mesmo · s = sair: ' >&2
    IFS= read -r resp <"$TTY"
    case "$resp" in
      c|C) break ;;
      s|S) exit 1 ;;
      *) info "Verificando de novo..."; sleep 5 ;;
    esac
  done
done

# ---------------------------------------------------------------- servidor de licenças
case "$LICENCA_SERVIDOR" in
  http*)
    info "Testando acesso ao servidor de licenças ($LICENCA_SERVIDOR)..."
    if SAIDA="$(curl -sS --max-time 10 -o /dev/null -w '%{http_code}' "$LICENCA_SERVIDOR/health" 2>&1)" && [ "$SAIDA" = "200" ]; then
      ok "Servidor de licenças acessível."
    else
      aviso "Esta VPS não conseguiu falar com o servidor de licenças: ${SAIDA:-sem resposta}"
      aviso "O sistema só inicia depois de validar a licença. Verifique a internet/DNS da VPS ou fale com o suporte."
      sim "Continuar mesmo assim?" N || exit 1
    fi
    ;;
esac

# ---------------------------------------------------------------- arquivos
info "Gerando configuração em $DIR..."
mkdir -p "$DIR"
cd "$DIR"

umask 077
cat > .env <<EOF
# HubLabel Disparador — gerado pelo instalador em $(date -u +%Y-%m-%dT%H:%MZ)
NODE_ENV=production
LICENCA_EMAIL=$LICENCA_EMAIL
SUPABASE_URL=$SUPABASE_URL
SUPABASE_SERVICE_ROLE_KEY=$SUPABASE_SERVICE_ROLE_KEY
SUPABASE_ANON_KEY=$SUPABASE_ANON_KEY
BACK_URL=https://$DOMINIO/webhook
EVOLUTION_BASE_URL=$EVOLUTION_BASE_URL
EVOLUTION_API_KEY=$EVOLUTION_API_KEY
S3_ENDPOINT=$S3_ENDPOINT
S3_ACCESS_KEY_ID=$S3_ACCESS_KEY_ID
S3_SECRET_ACCESS_KEY=$S3_SECRET_ACCESS_KEY
S3_BUCKET=$S3_BUCKET
S3_PUBLIC_BASE_URL=$S3_PUBLIC_BASE_URL
REDIS_URL=redis://redis:6379
EOF

if [ "$USAR_MINIO" = 1 ]; then
  cat > minio.env <<EOF
MINIO_ROOT_USER=$MINIO_USER
MINIO_ROOT_PASSWORD=$MINIO_PASS
EOF
fi
umask 022

{
  echo "$DOMINIO {"
  echo "  encode gzip"
  echo "  reverse_proxy hublabel:3090"
  echo "}"
  if [ "$USAR_MINIO" = 1 ]; then
    echo
    echo "$S3_DOMINIO {"
    echo "  reverse_proxy minio:9000"
    echo "}"
  fi
} > Caddyfile

cat > docker-compose.yml <<EOF
name: hublabel

services:
  hublabel:
    image: $IMAGE
    command: ["node", "src/all.js"]
    env_file: .env
    restart: unless-stopped
    depends_on: [redis]
    healthcheck:
      test: ["CMD", "wget", "-qO-", "http://127.0.0.1:3090/health"]
      interval: 30s
      timeout: 5s
      retries: 3
      start_period: 40s
    logging: { driver: json-file, options: { max-size: "20m", max-file: "3" } }

  redis:
    image: redis:7-alpine
    command: ["redis-server", "--appendonly", "yes", "--maxmemory", "200mb", "--maxmemory-policy", "allkeys-lru"]
    volumes: [redis_data:/data]
    restart: unless-stopped

  caddy:
    image: caddy:2-alpine
    ports: ["80:80", "443:443"]
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - caddy_data:/data
      - caddy_config:/config
    restart: unless-stopped
EOF

if [ "$USAR_MINIO" = 1 ]; then
  cat >> docker-compose.yml <<EOF

  minio:
    image: minio/minio:latest
    command: ["server", "/data", "--console-address", ":9001"]
    env_file: minio.env
    volumes: [minio_data:/data]
    restart: unless-stopped

  minio-init:
    image: minio/mc:latest
    env_file: minio.env
    depends_on: [minio]
    restart: "no"
    entrypoint: ["/bin/sh", "-c"]
    command:
      - >-
        until mc alias set local http://minio:9000 "\$\$MINIO_ROOT_USER" "\$\$MINIO_ROOT_PASSWORD" >/dev/null 2>&1; do sleep 2; done;
        mc mb -p local/$S3_BUCKET && mc anonymous set download local/$S3_BUCKET
EOF
fi

cat >> docker-compose.yml <<EOF

volumes:
  redis_data:
  caddy_data:
  caddy_config:
EOF
[ "$USAR_MINIO" = 1 ] && echo "  minio_data:" >> docker-compose.yml

cat > atualizar.sh <<'EOF'
#!/usr/bin/env bash
# Atualiza o HubLabel para a versão mais nova (mantém configurações e dados).
set -e
cd "$(dirname "$0")"
docker compose pull
docker compose up -d --remove-orphans
docker image prune -f >/dev/null
echo "Atualizado."
EOF
chmod +x atualizar.sh

# ---------------------------------------------------------------- subir
info "Baixando imagens e subindo (pode levar alguns minutos)..."
docker compose pull
docker compose up -d --remove-orphans

info "Aguardando o sistema iniciar..."
for _ in $(seq 1 60); do
  if docker compose exec -T hublabel wget -qO- http://127.0.0.1:3090/health >/dev/null 2>&1; then
    echo
    ok "HubLabel no ar!"
    echo
    echo "  Telas:            https://$DOMINIO/webhook/login"
    echo "  Webhook Meta:     https://$DOMINIO/webhook/eventsmeta"
    echo "  Webhook Evolution: https://$DOMINIO/webhook/agente-no-whatsapp"
    [ "$USAR_MINIO" = 1 ] && echo "  S3 (mídias):      https://$S3_DOMINIO/$S3_BUCKET"
    echo
    echo "  Configuração:     $DIR/.env  (depois de editar: cd $DIR && docker compose up -d)"
    echo "  Atualizar:        $DIR/atualizar.sh"
    echo "  Logs:             cd $DIR && docker compose logs -f hublabel"
    echo
    echo "  O certificado HTTPS é emitido no primeiro acesso (pode levar até 1 minuto)."
    exit 0
  fi
  if docker compose ps --status exited hublabel 2>/dev/null | grep -q hublabel; then break; fi
  sleep 3
done

echo
aviso "O sistema não respondeu. Últimas linhas do log:"
docker compose logs --tail 30 hublabel
echo
aviso "Corrija o que o log indicar (ex.: licença, Supabase) em $DIR/.env e rode: cd $DIR && docker compose up -d"
exit 1

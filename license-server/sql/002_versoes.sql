-- USO INTERNO DO VENDEDOR — rode no Supabase de licenças (o mesmo do 001_licencas.sql).
-- Versões publicadas da imagem. O GitHub Action registra uma a cada build (POST /admin/versoes)
-- e o sistema de cada cliente consulta GET /v1/versao para mostrar "nova versão disponível".
-- Nome próprio (licenca_versoes) para não esbarrar em outra tabela "versoes" do mesmo banco.

create table if not exists public.licenca_versoes (
  versao        text primary key,          -- ex.: 1.0.57
  notas         text,                      -- o que mudou (mostrado ao cliente)
  publicada_em  timestamptz not null default now()
);

create index if not exists licenca_versoes_publicada_idx on public.licenca_versoes (publicada_em desc);

-- Só o service_role (servidor de licenças) acessa.
alter table public.licenca_versoes enable row level security;

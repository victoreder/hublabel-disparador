-- =============================================================================
-- Otimização das telas — índices que ainda NÃO estão no SQL do setup (OPCIONAL).
-- Os demais (conversas por conta/última mensagem, mensagens por conversa/data,
-- nome do contato com trigram, etc.) já são criados pelo criar-tabelas.sql:
-- https://raw.githubusercontent.com/victoreder/setup-hublabel/main/sql/criar-tabelas.sql
--
-- COMO RODAR: um comando por vez no SQL Editor do Supabase. "CONCURRENTLY" cria o
-- índice sem travar a gravação, mas não roda junto com outros comandos.
-- O ideal é levar estes dois para o criar-tabelas.sql.
-- =============================================================================

-- Busca por telefone com "contém" (ilike '%texto%') nos contatos — chat e tela de contatos.
create index concurrently if not exists idx_hub_contatos_telefone_trgm
  on public."SAAS_Contatos" using gin (telefone gin_trgm_ops);

-- Tela de contatos: lista paginada da conta, mais novos primeiro.
create index concurrently if not exists idx_hub_contatos_conta_created
  on public."SAAS_Contatos" ("contaId", created_at desc, id desc);

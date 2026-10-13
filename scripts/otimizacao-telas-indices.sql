-- =============================================================================
-- Otimização das telas — índices (OPCIONAL).
--
-- COMO RODAR: um comando por vez no SQL Editor do Supabase (selecione a linha e
-- execute). "CONCURRENTLY" cria o índice sem travar a gravação de mensagens, mas
-- não roda junto com outros comandos na mesma execução.
--
-- Antes, veja os índices que já existem (se já houver um equivalente, pule o comando):
--   select tablename, indexname, indexdef from pg_indexes
--   where schemaname = 'public'
--     and tablename in ('SAAS_Mensagens', 'SAAS_Conversas_Agentes', 'SAAS_Contatos', 'SAAS_Contatos_Etiquetas')
--   order by 1, 2;
-- =============================================================================

-- Chat: última mensagem de cada conversa (prévia na lista) e abrir a conversa.
create index concurrently if not exists idx_hub_mensagens_conversa_created
  on public."SAAS_Mensagens" ("conversaId", created_at desc);

-- Chat: lista de conversas da conta ordenada pela última mensagem.
create index concurrently if not exists idx_hub_conversas_conta_ultima
  on public."SAAS_Conversas_Agentes" ("contaId", "ultimaMensagem" desc nulls last, id desc);

-- Contatos: lista paginada da conta (mais novos primeiro).
create index concurrently if not exists idx_hub_contatos_conta_created
  on public."SAAS_Contatos" ("contaId", created_at desc, id desc);

-- Contatos: contagem por etiqueta (números da lateral) e filtro por etiqueta.
create index concurrently if not exists idx_hub_contatos_etiquetas_conta_etiqueta
  on public."SAAS_Contatos_Etiquetas" ("contaId", "etiquetaId");

-- Busca por nome/telefone com "contém" (ilike '%texto%') no chat e em contatos.
-- Precisa da extensão pg_trgm (já vem no Supabase; o comando abaixo só a liga).
create extension if not exists pg_trgm;

create index concurrently if not exists idx_hub_contatos_nome_trgm
  on public."SAAS_Contatos" using gin (nome gin_trgm_ops);

create index concurrently if not exists idx_hub_contatos_telefone_trgm
  on public."SAAS_Contatos" using gin (telefone gin_trgm_ops);

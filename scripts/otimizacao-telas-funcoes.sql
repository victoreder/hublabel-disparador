-- =============================================================================
-- Otimização das telas — funções (OPCIONAL). Rode no SQL Editor do Supabase.
-- Idempotente e seguro: só cria o que ainda não existe; nunca altera função existente.
--
-- As telas funcionam sem isto (têm um caminho alternativo), mas com a função o chat
-- busca a prévia das conversas numa única consulta pequena.
-- =============================================================================

-- Última mensagem (não apagada) de cada conversa da lista do chat.
-- Usada por chat.html (fetchLatestConversationMessages). SECURITY INVOKER (padrão):
-- respeita a RLS de SAAS_Mensagens exatamente como as consultas que a tela já faz.
do $$
begin
  if not exists (
    select 1
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname = 'get_chat_latest_messages'
  ) then
    execute $f$
      create function public.get_chat_latest_messages(p_conversa_ids bigint[])
      returns setof public."SAAS_Mensagens"
      language sql
      stable
      as $body$
        select m.*
        from unnest(p_conversa_ids) as c(id)
        cross join lateral (
          select mm.*
          from public."SAAS_Mensagens" mm
          where mm."conversaId" = c.id
            and mm.apagada = false
          order by mm.created_at desc
          limit 1
        ) m
      $body$
    $f$;
    grant execute on function public.get_chat_latest_messages(bigint[]) to authenticated;
  end if;
end $$;

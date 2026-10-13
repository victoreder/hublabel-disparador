# HubLabel — notas para quem mexe no código

## Banco de dados (Supabase)

O schema do banco **não está neste repositório**. Tabelas, RLS, funções (RPC), índices,
triggers e publicação do Realtime são criados pelo SQL do setup, que roda em toda
instalação:

https://raw.githubusercontent.com/victoreder/setup-hublabel/main/sql/criar-tabelas.sql

Antes de supor que uma tabela, coluna, função (ex.: `get_chat_overview`,
`get_chat_latest_messages`) ou índice existe ou não, consulte esse arquivo.
Mudanças de banco (novas funções/índices) vão para o repositório `setup-hublabel`.

## Telas

- HTML em `public/pages/*.html`, servido e otimizado por `src/inbound/paginas/` (ver README, "Desempenho das telas").
- Ao mexer numa tela, rode `npm run test:telas -- --base=HEAD <tela>`: compara a tela nova com a do último commit no Chromium.

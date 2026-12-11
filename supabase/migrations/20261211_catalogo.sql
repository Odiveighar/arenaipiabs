-- Executada no projeto Braventon em 11/12/2026 para o catálogo de teste.
-- Acesso de clientes não foi concedido; RLS permanece ativada sem políticas públicas.
begin;
create schema arenaipiabas;
revoke all on schema arenaipiabas from public, anon, authenticated;
create table arenaipiabas.jogadores (id uuid primary key default gen_random_uuid(), nome text not null, nome_pesquisa text, nacionalidade text, data_nascimento date, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table arenaipiabas.cartas (id uuid primary key default gen_random_uuid(), jogador_id uuid not null references arenaipiabas.jogadores(id), origem text not null, id_externo text not null, categoria text not null, nome_edicao text, temporada text, data_lancamento date, posicao text, overall smallint check (overall between 0 and 120), overall_max smallint check (overall_max between 0 and 120), clube text, imagem_url text, imagem_storage_path text, origem_imagem text, permissao_uso text, atributos jsonb not null default '{}'::jsonb, atualizado_em timestamptz not null default now(), unique(origem,id_externo));
create index arena_cartas_jogador_idx on arenaipiabas.cartas(jogador_id);
create index arena_cartas_categoria_data_idx on arenaipiabas.cartas(categoria,data_lancamento desc);
create index arena_jogadores_nome_idx on arenaipiabas.jogadores(nome);
alter table arenaipiabas.jogadores enable row level security;
alter table arenaipiabas.cartas enable row level security;
commit;

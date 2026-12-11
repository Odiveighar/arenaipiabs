-- Aplicada no projeto de teste. Expor apenas ofertas selecionadas, sem acesso direto às tabelas.
begin;
create table if not exists arenaipiabas.ofertas_demo (id uuid primary key default gen_random_uuid(), carta_id uuid not null references arenaipiabas.cartas(id), tipo text not null check (tipo in ('compra','leilao')), valor numeric(10,2) not null check (valor > 0), ativo boolean not null default true, unique(carta_id,tipo));
alter table arenaipiabas.ofertas_demo enable row level security;
revoke all on arenaipiabas.ofertas_demo from public, anon, authenticated;
insert into arenaipiabas.ofertas_demo(carta_id,tipo,valor) select c.id,case when row_number() over(order by c.id_externo) % 2 = 0 then 'compra' else 'leilao' end, 20 + (row_number() over(order by c.id_externo) * 2) from arenaipiabas.cartas c join arenaipiabas.jogadores j on j.id=c.jogador_id where c.origem='peslig' and j.nome='Ruud Gullit' on conflict(carta_id,tipo) do nothing;
create or replace function public.arenaipiabas_ofertas_demo() returns table(oferta_id uuid,carta_id uuid, id_externo text,nome text,posicao text,overall_base smallint,overall_max smallint,categoria text,nome_edicao text,impetos_slots smallint,imagem_url text,tipo text,valor numeric) language sql stable security definer set search_path = pg_catalog as $$ select o.id,c.id,c.id_externo,j.nome,c.posicao,coalesce(c.overall_base,c.overall),c.overall_max,c.categoria,c.nome_edicao,c.impetos_slots,case when c.permissao_uso='autorizado' then c.imagem_url else null end,o.tipo,o.valor from arenaipiabas.ofertas_demo o join arenaipiabas.cartas c on c.id=o.carta_id join arenaipiabas.jogadores j on j.id=c.jogador_id where o.ativo order by j.nome,c.id_externo $$;
revoke all on function public.arenaipiabas_ofertas_demo() from public;
grant execute on function public.arenaipiabas_ofertas_demo() to anon,authenticated;
commit;

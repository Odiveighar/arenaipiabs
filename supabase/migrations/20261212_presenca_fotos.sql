-- Presença aproximada: sessão autenticada envia atualização e aparece por até 90 segundos.
create table if not exists arenaipiabas.presencas (usuario_id uuid primary key references auth.users(id) on delete cascade, visto_em timestamptz not null default now());
alter table arenaipiabas.presencas enable row level security;
revoke all on arenaipiabas.presencas from public,anon,authenticated;
create or replace function public.arenaipiabas_online() returns table(nome text,foto_caminho text,cargo text) language plpgsql security definer set search_path=pg_catalog as $f$
begin
  if auth.uid() is null or not exists(select 1 from arenaipiabas.perfis p where p.usuario_id=auth.uid()) then raise exception 'Faça login no Arena'; end if;
  insert into arenaipiabas.presencas(usuario_id,visto_em) values(auth.uid(),now()) on conflict(usuario_id) do update set visto_em=excluded.visto_em;
  return query select p.nome,p.foto_caminho,coalesce(c.cargo,'JOGADOR') from arenaipiabas.presencas a join arenaipiabas.perfis p on p.usuario_id=a.usuario_id left join arenaipiabas.cargos c on c.usuario_id=a.usuario_id where a.visto_em>now()-interval '90 seconds' order by lower(p.nome),p.usuario_id;
end $f$;
revoke all on function public.arenaipiabas_online() from public,anon;
grant execute on function public.arenaipiabas_online() to authenticated;
update storage.buckets set file_size_limit=20971520 where id='arenaipiabas-perfis';

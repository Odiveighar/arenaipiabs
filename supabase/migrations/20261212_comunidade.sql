-- Estrutura da comunidade. O e-mail DEV é cadastrado separadamente no banco.
create table if not exists arenaipiabas.campeonatos(id uuid primary key default gen_random_uuid(),nome text not null check(char_length(nome) between 3 and 60),organizador uuid not null references auth.users(id),limite integer not null check(limite between 2 and 32),premio integer not null default 0 check(premio between 0 and 10000),status text not null default 'inscricoes' check(status in ('inscricoes','andamento','encerrado')),criado_em timestamptz not null default now());
create table if not exists arenaipiabas.inscricoes(campeonato_id uuid not null references arenaipiabas.campeonatos(id) on delete cascade,usuario_id uuid not null references auth.users(id),clube text not null check(char_length(clube) between 2 and 40),inscrito_em timestamptz not null default now(),primary key(campeonato_id,usuario_id));
create table if not exists arenaipiabas.cargos(usuario_id uuid primary key references auth.users(id) on delete cascade,cargo text not null check(cargo in ('DEV')),criado_em timestamptz not null default now());
create table if not exists arenaipiabas.dev_reservado(email text primary key);
create table if not exists arenaipiabas.perfis(usuario_id uuid primary key references auth.users(id) on delete cascade,nome text not null check(char_length(nome) between 2 and 40),foto_caminho text,atualizado_em timestamptz not null default now());
alter table arenaipiabas.campeonatos enable row level security;
alter table arenaipiabas.inscricoes enable row level security;
alter table arenaipiabas.cargos enable row level security;
alter table arenaipiabas.dev_reservado enable row level security;
alter table arenaipiabas.perfis enable row level security;
revoke all on arenaipiabas.campeonatos,arenaipiabas.inscricoes,arenaipiabas.cargos,arenaipiabas.dev_reservado,arenaipiabas.perfis from public,anon,authenticated;
CREATE OR REPLACE FUNCTION public.arenaipiabas_admin_encerrar_inscricoes(p_id uuid)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog'
AS $function$ begin if auth.uid() is null or not exists(select 1 from arenaipiabas.cargos where usuario_id=auth.uid() and cargo='DEV') then raise exception 'Acesso restrito ao administrador'; end if; update arenaipiabas.campeonatos set status='encerrado' where id=p_id and status='inscricoes'; if not found then raise exception 'Campeonato não encontrado ou já encerrado'; end if; end $function$;
CREATE OR REPLACE FUNCTION public.arenaipiabas_atualizar_perfil(p_nome text, p_foto_caminho text DEFAULT NULL::text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog'
AS $function$ begin if auth.uid() is null then raise exception 'Faça login'; end if; if p_nome is null or char_length(trim(p_nome)) not between 2 and 40 then raise exception 'Nome inválido'; end if; if p_foto_caminho is not null and p_foto_caminho not in (auth.uid()::text||'/avatar.jpg',auth.uid()::text||'/avatar.png',auth.uid()::text||'/avatar.webp') then raise exception 'Caminho de foto inválido'; end if; insert into arenaipiabas.perfis(usuario_id,nome,foto_caminho) values(auth.uid(),trim(p_nome),p_foto_caminho) on conflict(usuario_id) do update set nome=excluded.nome,foto_caminho=excluded.foto_caminho,atualizado_em=now(); end $function$;
CREATE OR REPLACE FUNCTION public.arenaipiabas_criar_campeonato(p_nome text, p_clube text, p_limite integer, p_premio integer)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog'
AS $function$ declare v_id uuid; begin if auth.uid() is null then raise exception 'Faça login para criar um campeonato'; end if; if p_nome is null or char_length(trim(p_nome)) not between 3 and 60 or p_clube is null or char_length(trim(p_clube)) not between 2 and 40 or p_limite is null or p_limite not between 2 and 32 or p_premio is null or p_premio not between 0 and 10000 then raise exception 'Confira os dados do campeonato'; end if; insert into arenaipiabas.campeonatos(nome,organizador,limite,premio) values(trim(p_nome),auth.uid(),p_limite,p_premio) returning id into v_id; insert into arenaipiabas.inscricoes(campeonato_id,usuario_id,clube) values(v_id,auth.uid(),trim(p_clube)); return v_id; end $function$;
CREATE OR REPLACE FUNCTION public.arenaipiabas_entrar_campeonato(p_id uuid, p_clube text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog'
AS $function$ declare v_limite integer; v_status text; begin if auth.uid() is null then raise exception 'Faça login para entrar'; end if; if p_clube is null or char_length(trim(p_clube)) not between 2 and 40 then raise exception 'Informe o nome do clube'; end if; select c.limite,c.status into v_limite,v_status from arenaipiabas.campeonatos c where c.id=p_id for update; if not found then raise exception 'Campeonato não encontrado'; end if; if exists(select 1 from arenaipiabas.inscricoes i where i.campeonato_id=p_id and i.usuario_id=auth.uid()) then raise exception 'Você já está inscrito'; end if; if v_status<>'inscricoes' then raise exception 'Inscrições encerradas'; end if; if (select count(*) from arenaipiabas.inscricoes i where i.campeonato_id=p_id)>=v_limite then raise exception 'Campeonato lotado'; end if; insert into arenaipiabas.inscricoes(campeonato_id,usuario_id,clube) values(p_id,auth.uid(),trim(p_clube)); end $function$;
CREATE OR REPLACE FUNCTION public.arenaipiabas_iniciar_perfil(p_nome text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog'
AS $function$ declare v_email text; v_confirmado timestamptz; v_nome text; v_cargo text; v_foto text; begin if auth.uid() is null then raise exception 'Faça login'; end if; select email,email_confirmed_at into v_email,v_confirmado from auth.users where id=auth.uid(); if v_confirmado is null then raise exception 'Confirme seu e-mail'; end if; if exists(select 1 from arenaipiabas.dev_reservado where email=lower(v_email)) then insert into arenaipiabas.cargos(usuario_id,cargo) values(auth.uid(),'DEV') on conflict(usuario_id) do update set cargo='DEV'; end if; v_nome:=left(coalesce(nullif(trim(p_nome),''),nullif(split_part(v_email,'@',1),''),'Jogador'),40); if char_length(v_nome)<2 then v_nome:='Jogador'; end if; insert into arenaipiabas.perfis(usuario_id,nome) values(auth.uid(),v_nome) on conflict(usuario_id) do nothing; select nome,foto_caminho into v_nome,v_foto from arenaipiabas.perfis where usuario_id=auth.uid(); select coalesce((select cargo from arenaipiabas.cargos where usuario_id=auth.uid()),'JOGADOR') into v_cargo; return jsonb_build_object('nome',v_nome,'foto_caminho',v_foto,'cargo',v_cargo); end $function$;
CREATE OR REPLACE FUNCTION public.arenaipiabas_listar_campeonatos()
 RETURNS TABLE(id uuid, nome text, limite integer, premio integer, status text, criado_em timestamp with time zone, participantes bigint, inscrito boolean, clubes text[])
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'pg_catalog'
AS $function$ select c.id,c.nome,c.limite,c.premio,c.status,c.criado_em,count(i.usuario_id),coalesce(bool_or(i.usuario_id=auth.uid()),false),coalesce(array_agg(i.clube order by i.inscrito_em) filter(where i.usuario_id is not null),array[]::text[]) from arenaipiabas.campeonatos c left join arenaipiabas.inscricoes i on i.campeonato_id=c.id where auth.uid() is not null group by c.id order by c.criado_em desc limit 100 $function$;
CREATE OR REPLACE FUNCTION public.arenaipiabas_meu_cargo()
 RETURNS text
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'pg_catalog'
AS $function$ select coalesce((select cargo from arenaipiabas.cargos where usuario_id=auth.uid()),'JOGADOR') $function$;
revoke all on function public.arenaipiabas_criar_campeonato(text,text,integer,integer),public.arenaipiabas_entrar_campeonato(uuid,text),public.arenaipiabas_listar_campeonatos(),public.arenaipiabas_meu_cargo(),public.arenaipiabas_admin_encerrar_inscricoes(uuid),public.arenaipiabas_iniciar_perfil(text),public.arenaipiabas_atualizar_perfil(text,text) from public,anon;
grant execute on function public.arenaipiabas_criar_campeonato(text,text,integer,integer),public.arenaipiabas_entrar_campeonato(uuid,text),public.arenaipiabas_listar_campeonatos(),public.arenaipiabas_meu_cargo(),public.arenaipiabas_admin_encerrar_inscricoes(uuid),public.arenaipiabas_iniciar_perfil(text),public.arenaipiabas_atualizar_perfil(text,text) to authenticated;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values ('arenaipiabas-perfis','arenaipiabas-perfis',true,1048576,array['image/jpeg','image/png','image/webp']) on conflict(id) do nothing;
create policy "arena_perfil_upload" on storage.objects for insert to authenticated with check (bucket_id='arenaipiabas-perfis' and name in (auth.uid()::text||'/avatar.jpg',auth.uid()::text||'/avatar.png',auth.uid()::text||'/avatar.webp'));
create policy "arena_perfil_atualizar" on storage.objects for update to authenticated using (bucket_id='arenaipiabas-perfis' and owner_id=auth.uid()::text) with check (bucket_id='arenaipiabas-perfis' and owner_id=auth.uid()::text and name in (auth.uid()::text||'/avatar.jpg',auth.uid()::text||'/avatar.png',auth.uid()::text||'/avatar.webp'));


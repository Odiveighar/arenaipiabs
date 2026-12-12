-- O upsert da foto precisa ler o próprio objeto; não concede listagem de objetos alheios.
create policy arena_perfil_leitura_propria on storage.objects for select to authenticated
using (bucket_id='arenaipiabas-perfis' and owner_id=auth.uid()::text);

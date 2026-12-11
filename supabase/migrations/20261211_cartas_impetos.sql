-- Aplicada em 11/12/2026. Guardar versões e ímpetos independentemente.
begin;
alter table arenaipiabas.cartas
  add column impetos_slots smallint check (impetos_slots between 0 and 2),
  add column impeto_fixo jsonb,
  add column impeto_adicional jsonb,
  add column overall_base smallint check (overall_base between 0 and 120),
  add column overall_cenario smallint check (overall_cenario between 0 and 120),
  add column cenario_calculo text,
  add column categorias_adicionais text[] not null default '{}',
  add column origem_url text;
commit;

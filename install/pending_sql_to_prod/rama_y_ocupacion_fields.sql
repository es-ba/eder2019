set search_path = eder;
set role to eder2019_owner;


-- new tables
create table "rama" (
  "rama" integer, 
  "descripcion" text
, primary key ("rama")
);
grant select, insert, update, delete on "rama" to eder2019_admin;
grant all on "rama" to eder2019_owner;

create table "ocupacion" (
  "ocupacion" integer, 
  "descripcion" text
, primary key ("ocupacion")
);
grant select, insert, update, delete on "ocupacion" to eder2019_admin;
grant all on "ocupacion" to eder2019_owner;


-- new fields in existing tables

ALTER TABLE personas 
  add column rama_padre integer, 
  add column obs_rama_padre text, 
  add column ocu_padre integer, 
  add column obs_ocu_padre text, 
  add column rama_madre integer, 
  add column obs_rama_madre text, 
  add column ocu_madre integer, 
  add column obs_ocu_madre text;

ALTER TABLE annios_personas
  add column rama integer, 
  add column obs_rama text, 
  add column ocu integer, 
  add column obs_ocu text;

-- configuring fields
---- cons
alter table "personas" add constraint "obs_rama_padre<>''" check ("obs_rama_padre"<>'');
alter table "personas" add constraint "obs_ocu_padre<>''" check ("obs_ocu_padre"<>'');
alter table "personas" add constraint "obs_rama_madre<>''" check ("obs_rama_madre"<>'');
alter table "personas" add constraint "obs_ocu_madre<>''" check ("obs_ocu_madre"<>'');

alter table "annios_personas" add constraint "obs_rama<>''" check ("obs_rama"<>'');
alter table "annios_personas" add constraint "obs_ocu<>''" check ("obs_ocu"<>'');

alter table "rama" add constraint "descripcion<>''" check ("descripcion"<>'');
alter table "ocupacion" add constraint "descripcion<>''" check ("descripcion"<>'');

-- enance
do $SQL_ENANCE$
  begin
    PERFORM enance_table('rama','rama');
    PERFORM enance_table('ocupacion','ocupacion');
  end
$SQL_ENANCE$;
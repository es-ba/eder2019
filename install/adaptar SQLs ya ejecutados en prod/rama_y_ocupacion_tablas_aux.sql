set search_path = eder;
set role to eder2019_owner;

----- table personas_aux
create table "personas_aux" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "p1" text, 
  "p2" bigint, 
  "p3a" date, 
  "p3b" bigint, 
  "seleccion" bigint, 
  "p4" bigint, 
  "e2" bigint, 
  "e6a" bigint, 
  "e12a" bigint, 
  "e13" bigint, 
  "e16a" bigint, 
  "ti7" bigint, 
  "ti1" bigint, 
  "ti2" text, 
  "ti3" bigint, 
  "ti4" interval, 
  "ti6" bigint, 
  "espti6_4" text, 
  "eder1_1mes" bigint, 
  "eder1_1annio" bigint, 
  "retro" bigint, 
  "eder13_0" bigint, 
  "eder13_1" bigint, 
  "esp13_1_2" text, 
  "esp13_1_3" text, 
  "esp13_1_4" text, 
  "eder13_2" bigint, 
  "eder13_3" bigint, 
  "eder13_4" bigint, 
  "eder13_5" bigint, 
  "eder13_6" bigint, 
  "eder13_7" text, 
  "eder13_7h" text, 
  "eder13_8" text, 
  "eder13_9" bigint, 
  "eder13_10" text, 
  "eder14_0" bigint, 
  "eder14_1" bigint, 
  "esp14_1_2" text, 
  "esp_14_1_3" text, 
  "esp_14_1_4" text, 
  "eder14_2" bigint, 
  "eder14_3" bigint, 
  "eder14_4" bigint, 
  "eder14_5" bigint, 
  "eder14_6" bigint, 
  "eder14_7" text, 
  "eder14_7h" text, 
  "eder14_8" text, 
  "eder14_9" bigint, 
  "eder14_10" text, 
  "eder15_1" bigint, 
  "eder15_2" bigint, 
  "eder16" bigint, 
  "observaciones" text, 
  "ti5" interval, 
  "f2_fin" bigint, 
  "f3_fin" bigint, 
  "f4_fin" bigint, 
  "f5_fin" bigint, 
  "f5_10_fin" bigint, 
  "f6_2a_fin" bigint, 
  "f6_2b_fin" bigint, 
  "f6_2c_fin" bigint, 
  "f6_2d_fin" bigint, 
  "f6_2e_fin" bigint, 
  "f6_3_fin" bigint, 
  "f7_3_fin" bigint, 
  "f7_4_fin" bigint, 
  "f7_5_fin" bigint, 
  "f7_6_fin" bigint, 
  "f7_7_fin" bigint, 
  "f8_padre_fin" bigint, 
  "f9_1_fin" bigint, 
  "f9_2_fin" bigint, 
  "f9_3_fin" bigint, 
  "f10_padre_fin" bigint, 
  "f11_fin" bigint, 
  "f12_1_fin" bigint, 
  "f12_1b_fin" bigint, 
  "f12_1c_fin" bigint, 
  "f12_1d_fin" bigint, 
  "f12_1e_fin" bigint, 
  "f12_1f_fin" bigint, 
  "f12_3_fin" bigint, 
  "eder2_1" bigint, 
  "eder2_1_2_esp" text, 
  "eder2_1_3_esp" text, 
  "eder2_1_4_esp" text, 
  "eder2_2" bigint, 
  "eder3_1" bigint, 
  "eder4_1" bigint, 
  "eder4_4" bigint, 
  "eder4_5" bigint, 
  "eder4_6" bigint, 
  "eder5_1" bigint, 
  "eder6_1" bigint, 
  "eder6_2a_dis" bigint, 
  "eder6_2b_dis" bigint, 
  "eder6_2c_dis" bigint, 
  "eder6_2d_dis" bigint, 
  "eder6_2e_dis" bigint, 
  "eder7_1" bigint, 
  "eder7_1a" bigint, 
  "eder7_2" bigint, 
  "eder7_2b" bigint, 
  "eder7_3_dis" bigint, 
  "eder7_4_dis" bigint, 
  "eder7_5_dis" bigint, 
  "eder7_6_dis" bigint, 
  "eder7_7_dis" bigint, 
  "eder8_1" bigint, 
  "f_cony" bigint, 
  "eder9_1_dis" bigint, 
  "eder9_2_dis" bigint, 
  "eder9_3_dis" bigint, 
  "eder10_1" bigint, 
  "eder10_1a" bigint, 
  "f_hijos" bigint, 
  "eder10_9" bigint, 
  "eder11_1" bigint, 
  "eder11_2" bigint, 
  "eder11_2a" bigint, 
  "eder12_1a_dis" bigint, 
  "eder12_1b_dis" bigint, 
  "eder12_1c_dis" bigint, 
  "eder12_1d_dis" bigint, 
  "eder12_1e_dis" bigint, 
  "eder12_1f_dis" bigint, 
  "eder12_3_dis" bigint, 
  "rama_padre" integer, 
  "obs_rama_padre" text, 
  "ocu_padre" integer, 
  "obs_ocu_padre" text, 
  "rama_madre" integer, 
  "obs_rama_madre" text, 
  "ocu_madre" integer, 
  "obs_ocu_madre" text
, primary key ("operativo", "enc", "hogar", "p0")
);
grant select, insert, update, delete, references on "personas_aux" to eder2019_admin;
grant all on "personas_aux" to eder2019_owner;

--cons
alter table "personas_aux" add constraint "operativo<>''" check ("operativo"<>'');
alter table "personas_aux" alter column "operativo" set not null;
alter table "personas_aux" add constraint "enc<>''" check ("enc"<>'');
alter table "personas_aux" alter column "enc" set not null;
alter table "personas_aux" alter column "hogar" set not null;
alter table "personas_aux" alter column "p0" set not null;
alter table "personas_aux" add constraint "p1<>''" check ("p1"<>'');
alter table "personas_aux" add constraint "ti2<>''" check ("ti2"<>'');
alter table "personas_aux" add constraint "espti6_4<>''" check ("espti6_4"<>'');
alter table "personas_aux" add constraint "esp13_1_2<>''" check ("esp13_1_2"<>'');
alter table "personas_aux" add constraint "esp13_1_3<>''" check ("esp13_1_3"<>'');
alter table "personas_aux" add constraint "esp13_1_4<>''" check ("esp13_1_4"<>'');
alter table "personas_aux" add constraint "eder13_7<>''" check ("eder13_7"<>'');
alter table "personas_aux" add constraint "eder13_7h<>''" check ("eder13_7h"<>'');
alter table "personas_aux" add constraint "eder13_8<>''" check ("eder13_8"<>'');
alter table "personas_aux" add constraint "eder13_10<>''" check ("eder13_10"<>'');
alter table "personas_aux" add constraint "esp14_1_2<>''" check ("esp14_1_2"<>'');
alter table "personas_aux" add constraint "esp_14_1_3<>''" check ("esp_14_1_3"<>'');
alter table "personas_aux" add constraint "esp_14_1_4<>''" check ("esp_14_1_4"<>'');
alter table "personas_aux" add constraint "eder14_7<>''" check ("eder14_7"<>'');
alter table "personas_aux" add constraint "eder14_7h<>''" check ("eder14_7h"<>'');
alter table "personas_aux" add constraint "eder14_8<>''" check ("eder14_8"<>'');
alter table "personas_aux" add constraint "eder14_10<>''" check ("eder14_10"<>'');
alter table "personas_aux" add constraint "observaciones<>''" check ("observaciones"<>'');
alter table "personas_aux" add constraint "eder2_1_2_esp<>''" check ("eder2_1_2_esp"<>'');
alter table "personas_aux" add constraint "eder2_1_3_esp<>''" check ("eder2_1_3_esp"<>'');
alter table "personas_aux" add constraint "eder2_1_4_esp<>''" check ("eder2_1_4_esp"<>'');
alter table "personas_aux" add constraint "obs_rama_padre<>''" check ("obs_rama_padre"<>'');
alter table "personas_aux" add constraint "obs_ocu_padre<>''" check ("obs_ocu_padre"<>'');
alter table "personas_aux" add constraint "obs_rama_madre<>''" check ("obs_rama_madre"<>'');
alter table "personas_aux" add constraint "obs_ocu_madre<>''" check ("obs_ocu_madre"<>'');

--fks
--alter table "personas_aux" add constraint "personas_aux hogares REL" foreign key ("operativo", "enc", "hogar") references "hogares" ("operativo", "enc", "hogar")  on update cascade;
--index
create index "operativo,enc,hogar 4 personas_aux IDX" ON "personas_aux" ("operativo", "enc", "hogar");
--enances
--PERFORM enance_table('personas_aux','operativo,enc,hogar,p0');

-- table annios_personas_aux
create table "annios_personas_aux" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "annio" bigint, 
  "edad" bigint, 
  "eder2_3" bigint, 
  "eder2_3_2_esp" text, 
  "eder2_3_3_esp" text, 
  "eder2_3_4_esp" text, 
  "eder3_2" bigint, 
  "eder3_3" bigint, 
  "eder3_4" bigint, 
  "eder3_5" bigint, 
  "eder3_6" bigint, 
  "eder3_7" bigint, 
  "eder4_2" bigint, 
  "eder4_3" bigint, 
  "eder5_2" bigint, 
  "eder5_3" text, 
  "eder5_3h" text, 
  "eder5_4" text, 
  "eder5_5" text, 
  "eder5_6" bigint, 
  "eder5_7" bigint, 
  "eder5_8" bigint, 
  "eder5_9" bigint, 
  "eder5_10" bigint, 
  "eder6_2a" bigint, 
  "eder6_2b" bigint, 
  "eder6_2c" bigint, 
  "eder6_2d" bigint, 
  "eder6_2e" bigint, 
  "eder6_3" bigint, 
  "eder7_3" bigint, 
  "eder7_4" bigint, 
  "eder7_5" bigint, 
  "eder7_6" bigint, 
  "eder7_7" bigint, 
  "eder9_1" bigint, 
  "eder9_2" bigint, 
  "eder9_3" bigint, 
  "eder11_3" bigint, 
  "eder12_1a" bigint, 
  "eder12_1b" bigint, 
  "eder12_1c" bigint, 
  "eder12_1d" bigint, 
  "eder12_1e" bigint, 
  "eder12_1f" bigint, 
  "eder12_4" bigint, 
  "rama" integer, 
  "obs_rama" text, 
  "ocu" integer, 
  "obs_ocu" text
, primary key ("operativo", "enc", "hogar", "p0", "edad")
);
grant select, insert, update, delete, references on "annios_personas_aux" to eder2019_admin;
grant all on "annios_personas_aux" to eder2019_owner;

--conss
alter table "annios_personas_aux" add constraint "operativo<>''" check ("operativo"<>'');
alter table "annios_personas_aux" alter column "operativo" set not null;
alter table "annios_personas_aux" add constraint "enc<>''" check ("enc"<>'');
alter table "annios_personas_aux" alter column "enc" set not null;
alter table "annios_personas_aux" alter column "hogar" set not null;
alter table "annios_personas_aux" alter column "p0" set not null;
alter table "annios_personas_aux" alter column "edad" set not null;
alter table "annios_personas_aux" add constraint "eder2_3_2_esp<>''" check ("eder2_3_2_esp"<>'');
alter table "annios_personas_aux" add constraint "eder2_3_3_esp<>''" check ("eder2_3_3_esp"<>'');
alter table "annios_personas_aux" add constraint "eder2_3_4_esp<>''" check ("eder2_3_4_esp"<>'');
alter table "annios_personas_aux" add constraint "eder5_3<>''" check ("eder5_3"<>'');
alter table "annios_personas_aux" add constraint "eder5_3h<>''" check ("eder5_3h"<>'');
alter table "annios_personas_aux" add constraint "eder5_4<>''" check ("eder5_4"<>'');
alter table "annios_personas_aux" add constraint "eder5_5<>''" check ("eder5_5"<>'');
alter table "annios_personas_aux" add constraint "obs_rama<>''" check ("obs_rama"<>'');
alter table "annios_personas_aux" add constraint "obs_ocu<>''" check ("obs_ocu"<>'');

--fks
-- todavía no se había combinado por lo que imputó rama y tarea de padres y persona desde diferentes p0
--alter table "annios_personas_aux" add constraint "annios_personas_aux personas_aux REL" foreign key ("operativo", "enc", "hogar", "p0") references "personas_aux" ("operativo", "enc", "hogar", "p0")  on update cascade;

--index
create index "operativo,enc,hogar,p0 4 annios_personas_aux IDX" ON "annios_personas_aux" ("operativo", "enc", "hogar", "p0");

--enance
--PERFORM enance_table('annios_personas_aux','operativo,enc,hogar,p0,edad');


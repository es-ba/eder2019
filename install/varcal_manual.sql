do $SQL_DUMP$
 begin
----
set search_path = eder;
set role to eder2019_admin;

drop table if exists "eder2019_annios_hijos_calculada";
drop table if exists "eder2019_annios_conyuges_calculada";
drop table if exists "eder2019_annios_personas_calculada";
drop table if exists "eder2019_visitas_personas_calculada";
drop table if exists "eder2019_visitas_hogar_calculada";
drop table if exists "eder2019_hijos_calculada";
drop table if exists "eder2019_conyuges_calculada";
drop table if exists "eder2019_personas_calculada";
drop table if exists "eder2019_hogares_calculada";
drop table if exists "eder2019_tem_calculada";
----
create table "eder2019_annios_conyuges_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "conyuge" bigint, 
  "edad_c" bigint, 
  "eder8_3_comp" bigint, 
  "eder8_6_comp" bigint
, primary key ("operativo", "enc", "hogar", "p0", "conyuge", "edad_c")
);
grant select, insert, update, references on "eder2019_annios_conyuges_calculada" to eder2019_admin;
grant all on "eder2019_annios_conyuges_calculada" to eder2019_owner;



create table "eder2019_annios_hijos_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "hijo" bigint, 
  "edad_h" bigint, 
  "eder10_7_comp" bigint
, primary key ("operativo", "enc", "hogar", "p0", "hijo", "edad_h")
);
grant select, insert, update, references on "eder2019_annios_hijos_calculada" to eder2019_admin;
grant all on "eder2019_annios_hijos_calculada" to eder2019_owner;



create table "eder2019_annios_personas_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "edad" bigint, 
  "eder2_3_comp" bigint, 
  "eder3_2_comp" bigint, 
  "eder3_3_comp" bigint, 
  "eder3_4_comp" bigint, 
  "eder3_5_comp" bigint, 
  "eder3_6_comp" bigint, 
  "eder3_7_comp" bigint, 
  "eder4_2_comp" bigint, 
  "eder4_3_comp" bigint, 
  "eder5_2_comp" bigint, 
  "eder5_6_comp" bigint, 
  "eder5_7_comp" bigint, 
  "eder5_8_comp" bigint, 
  "eder5_9_comp" bigint, 
  "eder5_10_comp" bigint, 
  "eder6_2a_comp" bigint, 
  "eder6_2b_comp" bigint, 
  "eder6_2c_comp" bigint, 
  "eder6_2d_comp" bigint, 
  "eder6_2e_comp" bigint, 
  "eder6_3_comp" bigint, 
  "eder7_3_comp" bigint, 
  "eder7_4_comp" bigint, 
  "eder7_5_comp" bigint, 
  "eder7_6_comp" bigint, 
  "eder7_7_comp" bigint, 
  "eder9_1_comp" bigint, 
  "eder9_2_comp" bigint, 
  "eder9_3_comp" bigint, 
  "eder11_3_comp" bigint, 
  "eder12_1a_comp" bigint, 
  "eder12_1b_comp" bigint, 
  "eder12_1c_comp" bigint, 
  "eder12_1d_comp" bigint, 
  "eder12_1e_comp" bigint, 
  "eder12_1f_comp" bigint, 
  "eder12_4_comp" bigint
, primary key ("operativo", "enc", "hogar", "p0", "edad")
);
grant select, insert, update, references on "eder2019_annios_personas_calculada" to eder2019_admin;
grant all on "eder2019_annios_personas_calculada" to eder2019_owner;



create table "eder2019_conyuges_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "conyuge" bigint, 
  "cant_eder8_3_con_dato" bigint, 
  "ultimo_eder8_3" bigint
, primary key ("operativo", "enc", "hogar", "p0", "conyuge")
);
grant select, insert, update, references on "eder2019_conyuges_calculada" to eder2019_admin;
grant all on "eder2019_conyuges_calculada" to eder2019_owner;



create table "eder2019_hijos_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "hijo" bigint, 
  "cant_eder10_7_con_dato" bigint
, primary key ("operativo", "enc", "hogar", "p0", "hijo")
);
grant select, insert, update, references on "eder2019_hijos_calculada" to eder2019_admin;
grant all on "eder2019_hijos_calculada" to eder2019_owner;



create table "eder2019_hogares_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "cant_pers" bigint, 
  "cant_tia" bigint, 
  "cant_ti1_1" bigint, 
  "ultimo_p0" bigint, 
  "cant_cony_hogar" bigint, 
  "annio_nac_cony_hogar" bigint
, primary key ("operativo", "enc", "hogar")
);
grant select, insert, update, references on "eder2019_hogares_calculada" to eder2019_admin;
grant all on "eder2019_hogares_calculada" to eder2019_owner;



create table "eder2019_personas_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "cant_eder4_2y3_con_dato" bigint, 
  "cant_eder6_3_con_dato" bigint, 
  "cant_eder6_2a_con_dato" bigint, 
  "cant_eder6_2b_con_dato" bigint, 
  "cant_eder6_2c_con_dato" bigint, 
  "cant_eder6_2d_con_dato" bigint, 
  "cant_eder6_2e_con_dato" bigint, 
  "cant_eder5_10_con_dato" bigint, 
  "cant_anniopers" bigint, 
  "cant_annios_postgrado" bigint, 
  "cant_annios_primaria" bigint, 
  "cant_annios_secundaria" bigint, 
  "cant_annios_terciaria" bigint, 
  "cant_annios_universitaria" bigint, 
  "cant_cony" bigint, 
  "cant_hijo" bigint, 
  "edad_comienzo_primaria" bigint, 
  "edad_comienzo_secundaria" bigint, 
  "edad_comienzo_terciaria" bigint, 
  "edad_comienzo_universitaria" bigint, 
  "edad_comienzo_postgrado" bigint, 
  "edad_final_primaria" bigint, 
  "edad_final_secundaria" bigint, 
  "edad_final_terciaria" bigint, 
  "edad_final_universitaria" bigint, 
  "edad_final_postgrado" bigint, 
  "ultimo_eder2_3" bigint, 
  "cant_eder7_3_con_dato" bigint, 
  "cant_eder7_4_con_dato" bigint, 
  "cant_eder7_5_con_dato" bigint, 
  "cant_eder7_6_con_dato" bigint, 
  "cant_eder7_7_con_dato" bigint, 
  "cant_eder9_1_con_dato" bigint, 
  "cant_eder9_2_con_dato" bigint, 
  "cant_eder9_3_con_dato" bigint, 
  "cant_eder12_1a_con_dato" bigint, 
  "cant_eder12_1b_con_dato" bigint, 
  "cant_eder12_1c_con_dato" bigint, 
  "cant_eder12_1d_con_dato" bigint, 
  "cant_eder12_1e_con_dato" bigint, 
  "cant_eder12_1f_con_dato" bigint, 
  "cant_eder12_4_con_dato" bigint, 
  "annio_ultimo_cony" bigint, 
  "edad_agr" bigint, 
  "ultimo_cony" bigint
, primary key ("operativo", "enc", "hogar", "p0")
);
grant select, insert, update, references on "eder2019_personas_calculada" to eder2019_admin;
grant all on "eder2019_personas_calculada" to eder2019_owner;



create table "eder2019_tem_calculada" (
  "operativo" text, 
  "enc" text, 
  "cant_hog" bigint
, primary key ("operativo", "enc")
);
grant select, insert, update, references on "eder2019_tem_calculada" to eder2019_admin;
grant all on "eder2019_tem_calculada" to eder2019_owner;



create table "eder2019_visitas_hogar_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "visita" bigint
, primary key ("operativo", "enc", "hogar", "visita")
);
grant select, insert, update, references on "eder2019_visitas_hogar_calculada" to eder2019_admin;
grant all on "eder2019_visitas_hogar_calculada" to eder2019_owner;



create table "eder2019_visitas_personas_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "visita_p" bigint
, primary key ("operativo", "enc", "hogar", "p0", "visita_p")
);
grant select, insert, update, references on "eder2019_visitas_personas_calculada" to eder2019_admin;
grant all on "eder2019_visitas_personas_calculada" to eder2019_owner;



-- conss
alter table "eder2019_annios_conyuges_calculada" add constraint "operativo<>''" check ("operativo"<>'');
alter table "eder2019_annios_conyuges_calculada" add constraint "enc<>''" check ("enc"<>'');
alter table "eder2019_annios_hijos_calculada" add constraint "operativo<>''" check ("operativo"<>'');
alter table "eder2019_annios_hijos_calculada" add constraint "enc<>''" check ("enc"<>'');
alter table "eder2019_annios_personas_calculada" add constraint "operativo<>''" check ("operativo"<>'');
alter table "eder2019_annios_personas_calculada" add constraint "enc<>''" check ("enc"<>'');
alter table "eder2019_conyuges_calculada" add constraint "operativo<>''" check ("operativo"<>'');
alter table "eder2019_conyuges_calculada" add constraint "enc<>''" check ("enc"<>'');
alter table "eder2019_hijos_calculada" add constraint "operativo<>''" check ("operativo"<>'');
alter table "eder2019_hijos_calculada" add constraint "enc<>''" check ("enc"<>'');
alter table "eder2019_hogares_calculada" add constraint "operativo<>''" check ("operativo"<>'');
alter table "eder2019_hogares_calculada" add constraint "enc<>''" check ("enc"<>'');
alter table "eder2019_personas_calculada" add constraint "operativo<>''" check ("operativo"<>'');
alter table "eder2019_personas_calculada" add constraint "enc<>''" check ("enc"<>'');
alter table "eder2019_tem_calculada" add constraint "operativo<>''" check ("operativo"<>'');
alter table "eder2019_tem_calculada" add constraint "enc<>''" check ("enc"<>'');
alter table "eder2019_visitas_hogar_calculada" add constraint "operativo<>''" check ("operativo"<>'');
alter table "eder2019_visitas_hogar_calculada" add constraint "enc<>''" check ("enc"<>'');
alter table "eder2019_visitas_personas_calculada" add constraint "operativo<>''" check ("operativo"<>'');
alter table "eder2019_visitas_personas_calculada" add constraint "enc<>''" check ("enc"<>'');
-- FKs
alter table "eder2019_annios_conyuges_calculada" add constraint "eder2019_annios_conyuges_calculada annios_conyuges REL" foreign key ("operativo", "enc", "hogar", "p0", "conyuge", "edad_c") references "annios_conyuges" ("operativo", "enc", "hogar", "p0", "conyuge", "edad_c")  on delete cascade on update cascade;
alter table "eder2019_annios_hijos_calculada" add constraint "eder2019_annios_hijos_calculada annios_hijos REL" foreign key ("operativo", "enc", "hogar", "p0", "hijo", "edad_h") references "annios_hijos" ("operativo", "enc", "hogar", "p0", "hijo", "edad_h")  on delete cascade on update cascade;
alter table "eder2019_annios_personas_calculada" add constraint "eder2019_annios_personas_calculada annios_personas REL" foreign key ("operativo", "enc", "hogar", "p0", "edad") references "annios_personas" ("operativo", "enc", "hogar", "p0", "edad")  on delete cascade on update cascade;
alter table "eder2019_conyuges_calculada" add constraint "eder2019_conyuges_calculada conyuges REL" foreign key ("operativo", "enc", "hogar", "p0", "conyuge") references "conyuges" ("operativo", "enc", "hogar", "p0", "conyuge")  on delete cascade on update cascade;
alter table "eder2019_hijos_calculada" add constraint "eder2019_hijos_calculada hijos REL" foreign key ("operativo", "enc", "hogar", "p0", "hijo") references "hijos" ("operativo", "enc", "hogar", "p0", "hijo")  on delete cascade on update cascade;
alter table "eder2019_hogares_calculada" add constraint "eder2019_hogares_calculada hogares REL" foreign key ("operativo", "enc", "hogar") references "hogares" ("operativo", "enc", "hogar")  on delete cascade on update cascade;
alter table "eder2019_personas_calculada" add constraint "eder2019_personas_calculada personas REL" foreign key ("operativo", "enc", "hogar", "p0") references "personas" ("operativo", "enc", "hogar", "p0")  on delete cascade on update cascade;
alter table "eder2019_tem_calculada" add constraint "eder2019_tem_calculada tem REL" foreign key ("operativo", "enc") references "tem" ("operativo", "enc")  on delete cascade on update cascade;
alter table "eder2019_visitas_hogar_calculada" add constraint "eder2019_visitas_hogar_calculada visitas_hogar REL" foreign key ("operativo", "enc", "hogar", "visita") references "visitas_hogar" ("operativo", "enc", "hogar", "visita")  on delete cascade on update cascade;
alter table "eder2019_visitas_personas_calculada" add constraint "eder2019_visitas_personas_calculada visitas_personas REL" foreign key ("operativo", "enc", "hogar", "p0", "visita_p") references "visitas_personas" ("operativo", "enc", "hogar", "p0", "visita_p")  on delete cascade on update cascade;
-- index
create index "eder2019_annios_conyuges_calculada annios_conyuges IDX" ON "eder2019_annios_conyuges_calculada" ("operativo", "enc", "hogar", "p0", "conyuge", "edad_c");
create index "eder2019_annios_hijos_calculada annios_hijos IDX" ON "eder2019_annios_hijos_calculada" ("operativo", "enc", "hogar", "p0", "hijo", "edad_h");
create index "eder2019_annios_personas_calculada annios_personas IDX" ON "eder2019_annios_personas_calculada" ("operativo", "enc", "hogar", "p0", "edad");
create index "eder2019_conyuges_calculada conyuges IDX" ON "eder2019_conyuges_calculada" ("operativo", "enc", "hogar", "p0", "conyuge");
create index "operativo,enc,hogar,p0,hijo 4 eder2019_hijos_calculada IDX" ON "eder2019_hijos_calculada" ("operativo", "enc", "hogar", "p0", "hijo");
create index "operativo,enc,hogar 4 eder2019_hogares_calculada IDX" ON "eder2019_hogares_calculada" ("operativo", "enc", "hogar");
create index "operativo,enc,hogar,p0 4 eder2019_personas_calculada IDX" ON "eder2019_personas_calculada" ("operativo", "enc", "hogar", "p0");
create index "operativo,enc 4 eder2019_tem_calculada IDX" ON "eder2019_tem_calculada" ("operativo", "enc");
create index "eder2019_visitas_hogar_calculada visitas_hogar IDX" ON "eder2019_visitas_hogar_calculada" ("operativo", "enc", "hogar", "visita");
create index "eder2019_visitas_personas_calculada visitas_personas IDX" ON "eder2019_visitas_personas_calculada" ("operativo", "enc", "hogar", "p0", "visita_p");
-- functions

----
INSERT INTO "eder2019_tem_calculada" ("operativo","enc") 
  SELECT "operativo","enc" FROM "tem";
INSERT INTO "eder2019_hogares_calculada" ("operativo","enc","hogar") 
  SELECT "operativo","enc","hogar" FROM "hogares";
INSERT INTO "eder2019_personas_calculada" ("operativo","enc","hogar","p0") 
  SELECT "operativo","enc","hogar","p0" FROM "personas";
INSERT INTO "eder2019_conyuges_calculada" ("operativo","enc","hogar","p0","conyuge") 
  SELECT "operativo","enc","hogar","p0","conyuge" FROM "conyuges";
INSERT INTO "eder2019_hijos_calculada" ("operativo","enc","hogar","p0","hijo") 
  SELECT "operativo","enc","hogar","p0","hijo" FROM "hijos";
INSERT INTO "eder2019_visitas_hogar_calculada" ("operativo","enc","hogar","visita") 
  SELECT "operativo","enc","hogar","visita" FROM "visitas_hogar";
INSERT INTO "eder2019_visitas_personas_calculada" ("operativo","enc","hogar","p0","visita_p") 
  SELECT "operativo","enc","hogar","p0","visita_p" FROM "visitas_personas";
INSERT INTO "eder2019_annios_personas_calculada" ("operativo","enc","hogar","p0","edad") 
  SELECT "operativo","enc","hogar","p0","edad" FROM "annios_personas";
INSERT INTO "eder2019_annios_conyuges_calculada" ("operativo","enc","hogar","p0","conyuge","edad_c") 
  SELECT "operativo","enc","hogar","p0","conyuge","edad_c" FROM "annios_conyuges";
INSERT INTO "eder2019_annios_hijos_calculada" ("operativo","enc","hogar","p0","hijo","edad_h") 
  SELECT "operativo","enc","hogar","p0","hijo","edad_h" FROM "annios_hijos";
----
CREATE OR REPLACE FUNCTION eder.gen_fun_var_calc() RETURNS TEXT
  LANGUAGE PLPGSQL AS
$GENERATOR$
declare
  v_sql text:=$THE_FUN$
CREATE OR REPLACE FUNCTION update_varcal_por_encuesta("p_operativo" text, "p_id_caso" text) RETURNS TEXT
  LANGUAGE PLPGSQL AS
$BODY$
BEGIN
-- Cada vez que se actualizan las variables calculadas, previamente se deben insertar los registros que no existan (on conflict do nothing)
-- de las tablas base (solo los campos pks), sin filtrar por p_id_caso para update_varcal o con dicho filtro para update_varcal_por_encuesta
    INSERT INTO "eder2019_tem_calculada" ("operativo","enc") 
      SELECT "operativo","enc" FROM "tem" WHERE operativo=p_operativo AND "enc"=p_id_caso ON CONFLICT DO NOTHING;
    INSERT INTO "eder2019_hogares_calculada" ("operativo","enc","hogar") 
      SELECT "operativo","enc","hogar" FROM "hogares" WHERE operativo=p_operativo AND "enc"=p_id_caso ON CONFLICT DO NOTHING;
    INSERT INTO "eder2019_personas_calculada" ("operativo","enc","hogar","p0") 
      SELECT "operativo","enc","hogar","p0" FROM "personas" WHERE operativo=p_operativo AND "enc"=p_id_caso ON CONFLICT DO NOTHING;
    INSERT INTO "eder2019_conyuges_calculada" ("operativo","enc","hogar","p0","conyuge") 
      SELECT "operativo","enc","hogar","p0","conyuge" FROM "conyuges" WHERE operativo=p_operativo AND "enc"=p_id_caso ON CONFLICT DO NOTHING;
    INSERT INTO "eder2019_hijos_calculada" ("operativo","enc","hogar","p0","hijo") 
      SELECT "operativo","enc","hogar","p0","hijo" FROM "hijos" WHERE operativo=p_operativo AND "enc"=p_id_caso ON CONFLICT DO NOTHING;
    INSERT INTO "eder2019_visitas_hogar_calculada" ("operativo","enc","hogar","visita") 
      SELECT "operativo","enc","hogar","visita" FROM "visitas_hogar" WHERE operativo=p_operativo AND "enc"=p_id_caso ON CONFLICT DO NOTHING;
    INSERT INTO "eder2019_visitas_personas_calculada" ("operativo","enc","hogar","p0","visita_p") 
      SELECT "operativo","enc","hogar","p0","visita_p" FROM "visitas_personas" WHERE operativo=p_operativo AND "enc"=p_id_caso ON CONFLICT DO NOTHING;
    INSERT INTO "eder2019_annios_personas_calculada" ("operativo","enc","hogar","p0","edad") 
      SELECT "operativo","enc","hogar","p0","edad" FROM "annios_personas" WHERE operativo=p_operativo AND "enc"=p_id_caso ON CONFLICT DO NOTHING;
    INSERT INTO "eder2019_annios_conyuges_calculada" ("operativo","enc","hogar","p0","conyuge","edad_c") 
      SELECT "operativo","enc","hogar","p0","conyuge","edad_c" FROM "annios_conyuges" WHERE operativo=p_operativo AND "enc"=p_id_caso ON CONFLICT DO NOTHING;
    INSERT INTO "eder2019_annios_hijos_calculada" ("operativo","enc","hogar","p0","hijo","edad_h") 
      SELECT "operativo","enc","hogar","p0","hijo","edad_h" FROM "annios_hijos" WHERE operativo=p_operativo AND "enc"=p_id_caso ON CONFLICT DO NOTHING;
    ----
  UPDATE eder2019_annios_conyuges_calculada
    SET 
        eder8_3_comp = annios_conyuges_comp.eder8_3_comp,
        eder8_6_comp = annios_conyuges_comp.eder8_6_comp
    FROM "annios_conyuges"  
      ,(SELECT "operativo","enc","hogar","p0","conyuge","edad_c",
          last_agg("annios_conyuges"."eder8_3") OVER (PARTITION BY operativo,enc,hogar,p0,conyuge order by edad_c) as eder8_3_comp,
          last_agg("annios_conyuges"."eder8_6") OVER (PARTITION BY operativo,enc,hogar,p0,conyuge order by edad_c) as eder8_6_comp
        FROM "annios_conyuges" LEFT JOIN "eder2019_annios_conyuges_calculada" using ("operativo","enc","hogar","p0","conyuge","edad_c")) as annios_conyuges_comp
    WHERE "annios_conyuges"."operativo"="eder2019_annios_conyuges_calculada"."operativo" AND "annios_conyuges"."enc"="eder2019_annios_conyuges_calculada"."enc" AND "annios_conyuges"."hogar"="eder2019_annios_conyuges_calculada"."hogar" AND "annios_conyuges"."p0"="eder2019_annios_conyuges_calculada"."p0" AND "annios_conyuges"."conyuge"="eder2019_annios_conyuges_calculada"."conyuge" AND "annios_conyuges"."edad_c"="eder2019_annios_conyuges_calculada"."edad_c" AND "annios_conyuges"."operativo"=p_operativo AND "annios_conyuges"."enc"=p_id_caso
      AND "annios_conyuges_comp"."operativo"="eder2019_annios_conyuges_calculada"."operativo" AND "annios_conyuges_comp"."enc"="eder2019_annios_conyuges_calculada"."enc" AND "annios_conyuges_comp"."hogar"="eder2019_annios_conyuges_calculada"."hogar" AND "annios_conyuges_comp"."p0"="eder2019_annios_conyuges_calculada"."p0" AND "annios_conyuges_comp"."conyuge"="eder2019_annios_conyuges_calculada"."conyuge" AND "annios_conyuges_comp"."edad_c"="eder2019_annios_conyuges_calculada"."edad_c";
  UPDATE eder2019_annios_hijos_calculada
    SET 
        eder10_7_comp = annios_hijos_comp.eder10_7_comp
    FROM "annios_hijos"  
      ,(SELECT "operativo","enc","hogar","p0","hijo","edad_h",
          last_agg("annios_hijos"."eder10_7") OVER (PARTITION BY operativo,enc,hogar,p0,hijo order by edad_h) as eder10_7_comp
        FROM "annios_hijos" LEFT JOIN "eder2019_annios_hijos_calculada" using ("operativo","enc","hogar","p0","hijo","edad_h")) as annios_hijos_comp
    WHERE "annios_hijos"."operativo"="eder2019_annios_hijos_calculada"."operativo" AND "annios_hijos"."enc"="eder2019_annios_hijos_calculada"."enc" AND "annios_hijos"."hogar"="eder2019_annios_hijos_calculada"."hogar" AND "annios_hijos"."p0"="eder2019_annios_hijos_calculada"."p0" AND "annios_hijos"."hijo"="eder2019_annios_hijos_calculada"."hijo" AND "annios_hijos"."edad_h"="eder2019_annios_hijos_calculada"."edad_h" AND "annios_hijos"."operativo"=p_operativo AND "annios_hijos"."enc"=p_id_caso
      AND "annios_hijos_comp"."operativo"="eder2019_annios_hijos_calculada"."operativo" AND "annios_hijos_comp"."enc"="eder2019_annios_hijos_calculada"."enc" AND "annios_hijos_comp"."hogar"="eder2019_annios_hijos_calculada"."hogar" AND "annios_hijos_comp"."p0"="eder2019_annios_hijos_calculada"."p0" AND "annios_hijos_comp"."hijo"="eder2019_annios_hijos_calculada"."hijo" AND "annios_hijos_comp"."edad_h"="eder2019_annios_hijos_calculada"."edad_h";
  UPDATE eder2019_annios_personas_calculada
    SET 
        eder2_3_comp = annios_personas_comp.eder2_3_comp,
        eder3_2_comp = annios_personas_comp.eder3_2_comp,
        eder3_3_comp = annios_personas_comp.eder3_3_comp,
        eder3_4_comp = annios_personas_comp.eder3_4_comp,
        eder3_5_comp = annios_personas_comp.eder3_5_comp,
        eder3_6_comp = annios_personas_comp.eder3_6_comp,
        eder3_7_comp = annios_personas_comp.eder3_7_comp,
        eder4_2_comp = annios_personas_comp.eder4_2_comp,
        eder4_3_comp = annios_personas_comp.eder4_3_comp,
        eder5_2_comp = annios_personas_comp.eder5_2_comp,
        eder5_6_comp = annios_personas_comp.eder5_6_comp,
        eder5_7_comp = annios_personas_comp.eder5_7_comp,
        eder5_8_comp = annios_personas_comp.eder5_8_comp,
        eder5_9_comp = annios_personas_comp.eder5_9_comp,
        eder5_10_comp = annios_personas_comp.eder5_10_comp,
        eder6_2a_comp = annios_personas_comp.eder6_2a_comp,
        eder6_2b_comp = annios_personas_comp.eder6_2b_comp,
        eder6_2c_comp = annios_personas_comp.eder6_2c_comp,
        eder6_2d_comp = annios_personas_comp.eder6_2d_comp,
        eder6_2e_comp = annios_personas_comp.eder6_2e_comp,
        eder6_3_comp = annios_personas_comp.eder6_3_comp,
        eder7_3_comp = annios_personas_comp.eder7_3_comp,
        eder7_4_comp = annios_personas_comp.eder7_4_comp,
        eder7_5_comp = annios_personas_comp.eder7_5_comp,
        eder7_6_comp = annios_personas_comp.eder7_6_comp,
        eder7_7_comp = annios_personas_comp.eder7_7_comp,
        eder9_1_comp = annios_personas_comp.eder9_1_comp,
        eder9_2_comp = annios_personas_comp.eder9_2_comp,
        eder9_3_comp = annios_personas_comp.eder9_3_comp,
        eder11_3_comp = annios_personas_comp.eder11_3_comp,
        eder12_1a_comp = annios_personas_comp.eder12_1a_comp,
        eder12_1b_comp = annios_personas_comp.eder12_1b_comp,
        eder12_1c_comp = annios_personas_comp.eder12_1c_comp,
        eder12_1d_comp = annios_personas_comp.eder12_1d_comp,
        eder12_1e_comp = annios_personas_comp.eder12_1e_comp,
        eder12_1f_comp = annios_personas_comp.eder12_1f_comp,
        eder12_4_comp = annios_personas_comp.eder12_4_comp
    FROM "annios_personas"  
      ,(SELECT "operativo","enc","hogar","p0","edad",
               last_agg("annios_personas"."eder2_3") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder2_3_comp,
last_agg("annios_personas"."eder3_2") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder3_2_comp,
last_agg("annios_personas"."eder3_3") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder3_3_comp,
last_agg("annios_personas"."eder3_4") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder3_4_comp,
last_agg("annios_personas"."eder3_5") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder3_5_comp,
last_agg("annios_personas"."eder3_6") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder3_6_comp,
last_agg("annios_personas"."eder3_7") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder3_7_comp,
last_agg("annios_personas"."eder4_2") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder4_2_comp,
last_agg("annios_personas"."eder4_3") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder4_3_comp,
last_agg("annios_personas"."eder5_2") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder5_2_comp,
last_agg("annios_personas"."eder5_6") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder5_6_comp,
last_agg("annios_personas"."eder5_7") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder5_7_comp,
last_agg("annios_personas"."eder5_8") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder5_8_comp,
last_agg("annios_personas"."eder5_9") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder5_9_comp,
last_agg("annios_personas"."eder5_10") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder5_10_comp,
last_agg("annios_personas"."eder6_2a") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder6_2a_comp,
last_agg("annios_personas"."eder6_2b") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder6_2b_comp,
last_agg("annios_personas"."eder6_2c") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder6_2c_comp,
last_agg("annios_personas"."eder6_2d") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder6_2d_comp,
last_agg("annios_personas"."eder6_2e") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder6_2e_comp,
last_agg("annios_personas"."eder6_3") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder6_3_comp,
last_agg("annios_personas"."eder7_3") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder7_3_comp,
last_agg("annios_personas"."eder7_4") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder7_4_comp,
last_agg("annios_personas"."eder7_5") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder7_5_comp,
last_agg("annios_personas"."eder7_6") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder7_6_comp,
last_agg("annios_personas"."eder7_7") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder7_7_comp,
last_agg("annios_personas"."eder9_1") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder9_1_comp,
last_agg("annios_personas"."eder9_2") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder9_2_comp,
last_agg("annios_personas"."eder9_3") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder9_3_comp,
last_agg("annios_personas"."eder11_3") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder11_3_comp,
last_agg("annios_personas"."eder12_1a") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder12_1a_comp,
last_agg("annios_personas"."eder12_1b") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder12_1b_comp,
last_agg("annios_personas"."eder12_1c") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder12_1c_comp,
last_agg("annios_personas"."eder12_1d") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder12_1d_comp,
last_agg("annios_personas"."eder12_1e") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder12_1e_comp,
last_agg("annios_personas"."eder12_1f") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder12_1f_comp,
last_agg("annios_personas"."eder12_4") OVER (PARTITION BY operativo,enc,hogar,p0 order by edad) as eder12_4_comp
        FROM "annios_personas" LEFT JOIN "eder2019_annios_personas_calculada" using ("operativo","enc","hogar","p0","edad")) as annios_personas_comp
    WHERE "annios_personas"."operativo"="eder2019_annios_personas_calculada"."operativo" AND "annios_personas"."enc"="eder2019_annios_personas_calculada"."enc" AND "annios_personas"."hogar"="eder2019_annios_personas_calculada"."hogar" AND "annios_personas"."p0"="eder2019_annios_personas_calculada"."p0" AND "annios_personas"."edad"="eder2019_annios_personas_calculada"."edad" AND "annios_personas"."operativo"=p_operativo AND "annios_personas"."enc"=p_id_caso
      AND "annios_personas_comp"."operativo"="eder2019_annios_personas_calculada"."operativo" AND "annios_personas_comp"."enc"="eder2019_annios_personas_calculada"."enc" AND "annios_personas_comp"."hogar"="eder2019_annios_personas_calculada"."hogar" AND "annios_personas_comp"."p0"="eder2019_annios_personas_calculada"."p0" AND "annios_personas_comp"."edad"="eder2019_annios_personas_calculada"."edad";
  UPDATE eder2019_conyuges_calculada
    SET 
        cant_eder8_3_con_dato = annios_conyuges_agg.cant_eder8_3_con_dato,
        ultimo_eder8_3 = annios_conyuges_agg.ultimo_eder8_3
    FROM "conyuges"  
      ,LATERAL (
        SELECT
        count(nullif(CASE WHEN informado("annios_conyuges"."eder8_3") THEN true ELSE NULL END,false)) as cant_eder8_3_con_dato,
        last_agg("annios_conyuges"."eder8_3"  order by operativo,enc,hogar,p0,conyuge,edad_c) as ultimo_eder8_3
    FROM "annios_conyuges" LEFT JOIN "eder2019_annios_conyuges_calculada" using ("operativo","enc","hogar","p0","conyuge","edad_c")
        WHERE "conyuges"."operativo"="annios_conyuges"."operativo" AND "conyuges"."enc"="annios_conyuges"."enc" AND "conyuges"."hogar"="annios_conyuges"."hogar" AND "conyuges"."p0"="annios_conyuges"."p0" AND "conyuges"."conyuge"="annios_conyuges"."conyuge"
      ) as annios_conyuges_agg
    WHERE "conyuges"."operativo"="eder2019_conyuges_calculada"."operativo" AND "conyuges"."enc"="eder2019_conyuges_calculada"."enc" AND "conyuges"."hogar"="eder2019_conyuges_calculada"."hogar" AND "conyuges"."p0"="eder2019_conyuges_calculada"."p0" AND "conyuges"."conyuge"="eder2019_conyuges_calculada"."conyuge" AND "conyuges"."operativo"=p_operativo AND "conyuges"."enc"=p_id_caso;
  UPDATE eder2019_hijos_calculada
    SET 
        cant_eder10_7_con_dato = annios_hijos_agg.cant_eder10_7_con_dato
    FROM "hijos"  
      ,LATERAL (
        SELECT
        count(nullif(CASE WHEN informado("annios_hijos"."eder10_7") THEN true ELSE NULL END,false)) as cant_eder10_7_con_dato
    FROM "annios_hijos" LEFT JOIN "eder2019_annios_hijos_calculada" using ("operativo","enc","hogar","p0","hijo","edad_h")
        WHERE "hijos"."operativo"="annios_hijos"."operativo" AND "hijos"."enc"="annios_hijos"."enc" AND "hijos"."hogar"="annios_hijos"."hogar" AND "hijos"."p0"="annios_hijos"."p0" AND "hijos"."hijo"="annios_hijos"."hijo"
      ) as annios_hijos_agg
    WHERE "hijos"."operativo"="eder2019_hijos_calculada"."operativo" AND "hijos"."enc"="eder2019_hijos_calculada"."enc" AND "hijos"."hogar"="eder2019_hijos_calculada"."hogar" AND "hijos"."p0"="eder2019_hijos_calculada"."p0" AND "hijos"."hijo"="eder2019_hijos_calculada"."hijo" AND "hijos"."operativo"=p_operativo AND "hijos"."enc"=p_id_caso;
  UPDATE eder2019_hogares_calculada
    SET 
      cant_pers = personas_agg.cant_pers,
      cant_tia = personas_agg.cant_tia,
      cant_ti1_1 = personas_agg.cant_ti1_1,
      ultimo_p0 = personas_agg.ultimo_p0,
      cant_cony_hogar = personas_agg.cant_cony_hogar,
      annio_nac_cony_hogar = personas_agg.annio_nac_cony_hogar
    FROM "hogares"
      ,LATERAL (
        SELECT
            count(nullif(true,false)) as cant_pers,
            count(nullif(CASE WHEN informado("personas"."ti1") THEN true ELSE NULL END,false)) as cant_tia,
            count(nullif(CASE WHEN "personas"."ti1"=1 THEN true ELSE NULL END,false)) as cant_ti1_1,
            last_agg("personas"."p0" order by operativo,enc,hogar,p0) as ultimo_p0,
            count(nullif(CASE WHEN "personas"."p4"=2 THEN true ELSE NULL END,false)) as cant_cony_hogar,
            last_agg(CASE WHEN "personas"."p4"=2 THEN date_part('year', "personas"."p3a") ELSE NULL END order by operativo,enc,hogar,p0) as annio_nac_cony_hogar
        FROM "personas" LEFT JOIN "eder2019_personas_calculada" using ("operativo","enc","hogar","p0")
        WHERE "hogares"."operativo"="personas"."operativo" AND "hogares"."enc"="personas"."enc" AND "hogares"."hogar"="personas"."hogar"
      ) as personas_agg
    WHERE "hogares"."operativo"="eder2019_hogares_calculada"."operativo" AND "hogares"."enc"="eder2019_hogares_calculada"."enc" AND "hogares"."hogar"="eder2019_hogares_calculada"."hogar" AND "hogares"."operativo"=p_operativo AND "hogares"."enc"=p_id_caso;
  UPDATE eder2019_personas_calculada
    SET 
      cant_eder4_2y3_con_dato = annios_personas_agg.cant_eder4_2y3_con_dato,
      cant_eder6_3_con_dato = annios_personas_agg.cant_eder6_3_con_dato,
      cant_eder6_2a_con_dato = annios_personas_agg.cant_eder6_2a_con_dato,
      cant_eder6_2b_con_dato = annios_personas_agg.cant_eder6_2b_con_dato,
      cant_eder6_2c_con_dato = annios_personas_agg.cant_eder6_2c_con_dato,
      cant_eder6_2d_con_dato = annios_personas_agg.cant_eder6_2d_con_dato,
      cant_eder6_2e_con_dato = annios_personas_agg.cant_eder6_2e_con_dato,
      cant_eder5_10_con_dato = annios_personas_agg.cant_eder5_10_con_dato,
      cant_anniopers = annios_personas_agg.cant_anniopers,
      cant_annios_postgrado = annios_personas_agg.cant_annios_postgrado,
      cant_annios_primaria = annios_personas_agg.cant_annios_primaria,
      cant_annios_secundaria = annios_personas_agg.cant_annios_secundaria,
      cant_annios_terciaria = annios_personas_agg.cant_annios_terciaria,
      cant_annios_universitaria = annios_personas_agg.cant_annios_universitaria,
      cant_cony = conyuges_agg.cant_cony,
      cant_hijo = hijos_agg.cant_hijo,
      edad_comienzo_primaria = annios_personas_agg.edad_comienzo_primaria,
      edad_comienzo_secundaria = annios_personas_agg.edad_comienzo_secundaria,
      edad_comienzo_terciaria = annios_personas_agg.edad_comienzo_terciaria,
      edad_comienzo_universitaria = annios_personas_agg.edad_comienzo_universitaria,
      edad_comienzo_postgrado = annios_personas_agg.edad_comienzo_postgrado,
      edad_final_primaria = annios_personas_agg.edad_final_primaria,
      edad_final_secundaria = annios_personas_agg.edad_final_secundaria,
      edad_final_terciaria = annios_personas_agg.edad_final_terciaria,
      edad_final_universitaria = annios_personas_agg.edad_final_universitaria,
      edad_final_postgrado = annios_personas_agg.edad_final_postgrado,
      ultimo_eder2_3 = annios_personas_agg.ultimo_eder2_3,
      cant_eder7_3_con_dato = annios_personas_agg.cant_eder7_3_con_dato,
      cant_eder7_4_con_dato = annios_personas_agg.cant_eder7_4_con_dato,
      cant_eder7_5_con_dato = annios_personas_agg.cant_eder7_5_con_dato,
      cant_eder7_6_con_dato = annios_personas_agg.cant_eder7_6_con_dato,
      cant_eder7_7_con_dato = annios_personas_agg.cant_eder7_7_con_dato,
      cant_eder9_1_con_dato = annios_personas_agg.cant_eder9_1_con_dato,
      cant_eder9_2_con_dato = annios_personas_agg.cant_eder9_2_con_dato,
      cant_eder9_3_con_dato = annios_personas_agg.cant_eder9_3_con_dato,
      cant_eder12_1a_con_dato = annios_personas_agg.cant_eder12_1a_con_dato,
      cant_eder12_1b_con_dato = annios_personas_agg.cant_eder12_1b_con_dato,
      cant_eder12_1c_con_dato = annios_personas_agg.cant_eder12_1c_con_dato,
      cant_eder12_1d_con_dato = annios_personas_agg.cant_eder12_1d_con_dato,
      cant_eder12_1e_con_dato = annios_personas_agg.cant_eder12_1e_con_dato,
      cant_eder12_1f_con_dato = annios_personas_agg.cant_eder12_1f_con_dato,
      cant_eder12_4_con_dato = annios_personas_agg.cant_eder12_4_con_dato,
      annio_ultimo_cony = conyuges_agg.annio_ultimo_cony,
      ultimo_cony = conyuges_agg.ultimo_cony,
      edad_agr = case when null2zero(personas.p3b) >= 0 and null2zero(personas.p3b) <= 29 then null when null2zero(personas.p3b) >= 30 and null2zero(personas.p3b) <= 39 then null when null2zero(personas.p3b) >= 30 and null2zero(personas.p3b) <= 49 then null when null2zero(personas.p3b) >= 50 and null2zero(personas.p3b) <= 59 then null when null2zero(personas.p3b) >= 60 then null else lanzar_error("operativo"::text,"enc"::text,"hogar"::text,"p0"::text) end
    FROM "personas"  
      ,LATERAL (
        SELECT
          count(nullif(CASE WHEN informado("annios_personas"."eder4_2") and informado("annios_personas"."eder4_3") THEN true ELSE NULL END,false)) as cant_eder4_2y3_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder6_3") THEN true ELSE NULL END,false)) as cant_eder6_3_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder6_2a") THEN true ELSE NULL END,false)) as cant_eder6_2a_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder6_2b") THEN true ELSE NULL END,false)) as cant_eder6_2b_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder6_2c") THEN true ELSE NULL END,false)) as cant_eder6_2c_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder6_2d") THEN true ELSE NULL END,false)) as cant_eder6_2d_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder6_2e") THEN true ELSE NULL END,false)) as cant_eder6_2e_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder5_10") THEN true ELSE NULL END,false)) as cant_eder5_10_con_dato,
          count(nullif(true,false)) as cant_anniopers,
          count(nullif(CASE WHEN "annios_personas"."eder4_2"=7 THEN true ELSE NULL END,false)) as cant_annios_postgrado,
          count(nullif(CASE WHEN "annios_personas"."eder4_2"=3 THEN true ELSE NULL END,false)) as cant_annios_primaria,
          count(nullif(CASE WHEN "annios_personas"."eder4_2"=4 THEN true ELSE NULL END,false)) as cant_annios_secundaria,
          count(nullif(CASE WHEN "annios_personas"."eder4_2"=5 THEN true ELSE NULL END,false)) as cant_annios_terciaria,
          count(nullif(CASE WHEN "annios_personas"."eder4_2"=6 THEN true ELSE NULL END,false)) as cant_annios_universitaria,
          first(CASE WHEN "annios_personas"."eder4_2" = 3  THEN "annios_personas"."edad" ELSE NULL END order by annios_personas.edad) as edad_comienzo_primaria,
          first(CASE WHEN "annios_personas"."eder4_2" = 4  THEN "annios_personas"."edad" ELSE NULL END order by annios_personas.edad) as edad_comienzo_secundaria,
          first(CASE WHEN "annios_personas"."eder4_2" = 5 THEN "annios_personas"."edad" ELSE NULL END order by annios_personas.edad) as edad_comienzo_terciaria,
          first(CASE WHEN "annios_personas"."eder4_2" = 6  THEN "annios_personas"."edad" ELSE NULL END order by annios_personas.edad) as edad_comienzo_universitaria,
          first(CASE WHEN "annios_personas"."eder4_2" = 7 THEN "annios_personas"."edad" ELSE NULL END order by annios_personas.edad) as edad_comienzo_postgrado,
          last_agg(CASE WHEN "eder2019_annios_personas_calculada"."eder4_2_comp"=3 THEN "annios_personas"."edad" ELSE NULL END order by operativo,enc,hogar,p0,edad) as edad_final_primaria,
          last_agg(CASE WHEN "eder2019_annios_personas_calculada"."eder4_2_comp"=4 THEN "annios_personas"."edad" ELSE NULL END order by operativo,enc,hogar,p0,edad) as edad_final_secundaria,
          last_agg(CASE WHEN "eder2019_annios_personas_calculada"."eder4_2_comp"=5 THEN "annios_personas"."edad" ELSE NULL END order by operativo,enc,hogar,p0,edad) as edad_final_terciaria,
          last_agg(CASE WHEN "eder2019_annios_personas_calculada"."eder4_2_comp"=6 THEN "annios_personas"."edad" ELSE NULL END order by operativo,enc,hogar,p0,edad) as edad_final_universitaria,
          last_agg(CASE WHEN "eder2019_annios_personas_calculada"."eder4_2_comp"=7 THEN "annios_personas"."edad" ELSE NULL END order by operativo,enc,hogar,p0,edad) as edad_final_postgrado,
          last_agg("annios_personas"."eder2_3"  order by operativo,enc,hogar,p0,edad) as ultimo_eder2_3,
          count(nullif(CASE WHEN informado("annios_personas"."eder7_3") THEN true ELSE NULL END,false)) as cant_eder7_3_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder7_4") THEN true ELSE NULL END,false)) as cant_eder7_4_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder7_5") THEN true ELSE NULL END,false)) as cant_eder7_5_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder7_6") THEN true ELSE NULL END,false)) as cant_eder7_6_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder7_7") THEN true ELSE NULL END,false)) as cant_eder7_7_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder9_1") THEN true ELSE NULL END,false)) as cant_eder9_1_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder9_2") THEN true ELSE NULL END,false)) as cant_eder9_2_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder9_3") THEN true ELSE NULL END,false)) as cant_eder9_3_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder12_1a") THEN true ELSE NULL END,false)) as cant_eder12_1a_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder12_1b") THEN true ELSE NULL END,false)) as cant_eder12_1b_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder12_1c") THEN true ELSE NULL END,false)) as cant_eder12_1c_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder12_1d") THEN true ELSE NULL END,false)) as cant_eder12_1d_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder12_1e") THEN true ELSE NULL END,false)) as cant_eder12_1e_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder12_1f") THEN true ELSE NULL END,false)) as cant_eder12_1f_con_dato,
          count(nullif(CASE WHEN informado("annios_personas"."eder12_4") THEN true ELSE NULL END,false)) as cant_eder12_4_con_dato
        FROM "annios_personas" LEFT JOIN "eder2019_annios_personas_calculada" using ("operativo","enc","hogar","p0","edad")
        WHERE "personas"."operativo"="annios_personas"."operativo" AND "personas"."enc"="annios_personas"."enc" AND "personas"."hogar"="annios_personas"."hogar" AND "personas"."p0"="annios_personas"."p0"
      ) as annios_personas_agg
      ,LATERAL (
        SELECT
            count(nullif(true,false)) as cant_cony,
            last_agg("conyuges"."eder8_2b" order by operativo,enc,hogar,p0,conyuge) as annio_ultimo_cony,
            last_agg("conyuges"."conyuge" order by operativo,enc,hogar,p0,conyuge) as ultimo_cony
        FROM "conyuges" LEFT JOIN "eder2019_conyuges_calculada" using ("operativo","enc","hogar","p0","conyuge")
        WHERE "personas"."operativo"="conyuges"."operativo" AND "personas"."enc"="conyuges"."enc" AND "personas"."hogar"="conyuges"."hogar" AND "personas"."p0"="conyuges"."p0"
      ) as conyuges_agg
      ,LATERAL (
        SELECT
            count(nullif(true,false)) as cant_hijo
        FROM "hijos" LEFT JOIN "eder2019_hijos_calculada" using ("operativo","enc","hogar","p0","hijo")
        WHERE "personas"."operativo"="hijos"."operativo" AND "personas"."enc"="hijos"."enc" AND "personas"."hogar"="hijos"."hogar" AND "personas"."p0"="hijos"."p0"
      ) as hijos_agg
    WHERE "personas"."operativo"="eder2019_personas_calculada"."operativo" AND "personas"."enc"="eder2019_personas_calculada"."enc" AND "personas"."hogar"="eder2019_personas_calculada"."hogar" AND "personas"."p0"="eder2019_personas_calculada"."p0" AND "personas"."operativo"=p_operativo AND "personas"."enc"=p_id_caso;
  UPDATE eder2019_tem_calculada
    SET 
      cant_hog = hogares_agg.cant_hog
    FROM "tem"  
      ,LATERAL (
        SELECT
            count(nullif(true,false)) as cant_hog
        FROM "hogares" LEFT JOIN "eder2019_hogares_calculada" using ("operativo","enc","hogar")
        WHERE "tem"."operativo"="hogares"."operativo" AND "tem"."enc"="hogares"."enc"
      ) as hogares_agg
    WHERE "tem"."operativo"="eder2019_tem_calculada"."operativo" AND "tem"."enc"="eder2019_tem_calculada"."enc" AND "tem"."operativo"=p_operativo AND "tem"."enc"=p_id_caso;
  RETURN 'OK';
END;
$BODY$;
$THE_FUN$;
begin 
  -- TODO: hacer este reemplazo en JS
  execute v_sql;
  execute replace(regexp_replace(replace(
    v_sql,
    $$update_varcal_por_encuesta("p_operativo" text, "p_id_caso" text) RETURNS TEXT$$, $$update_varcal("p_operativo" text) RETURNS TEXT$$),
    $$(.* )".*"\."enc"=p_id_caso(.*)$$, $$\1TRUE\2$$,'gm'),
    $$"enc"=p_id_caso$$, $$TRUE$$);
  return '2GENERATED';
end;
$GENERATOR$;        
----
perform gen_fun_var_calc();
----
UPDATE operativos SET calculada=now()::timestamp(0) WHERE operativo='eder2019';
UPDATE tabla_datos SET generada=now()::timestamp(0) WHERE operativo='eder2019' AND tipo='calculada';
----
end
$SQL_DUMP$--- tocado a mano el 18 de diciembre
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
  "edad_c" bigint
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
  "edad_h" bigint
, primary key ("operativo", "enc", "hogar", "p0", "hijo", "edad_h")
);
grant select, insert, update, references on "eder2019_annios_hijos_calculada" to eder2019_admin;
grant all on "eder2019_annios_hijos_calculada" to eder2019_owner;



create table "eder2019_annios_personas_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "edad" bigint
, primary key ("operativo", "enc", "hogar", "p0", "edad")
);
grant select, insert, update, references on "eder2019_annios_personas_calculada" to eder2019_admin;
grant all on "eder2019_annios_personas_calculada" to eder2019_owner;



create table "eder2019_conyuges_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "conyuge" bigint
, primary key ("operativo", "enc", "hogar", "p0", "conyuge")
);
grant select, insert, update, references on "eder2019_conyuges_calculada" to eder2019_admin;
grant all on "eder2019_conyuges_calculada" to eder2019_owner;



create table "eder2019_hijos_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "hijo" bigint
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
  "ultimo_p0" bigint
, primary key ("operativo", "enc", "hogar")
);
grant select, insert, update, references on "eder2019_hogares_calculada" to eder2019_admin;
grant all on "eder2019_hogares_calculada" to eder2019_owner;



create table "eder2019_personas_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "cant_cony" bigint, 
  "cant_hijo" bigint, 
  "ultimo_eder2_3" bigint, 
  "cant_eder4_2y3_con_dato" bigint, 
  "cant_eder6_3_con_dato" bigint, 
  "cant_eder6_2a_con_dato" bigint, 
  "cant_eder6_2b_con_dato" bigint, 
  "cant_eder6_2c_con_dato" bigint, 
  "cant_eder6_2d_con_dato" bigint, 
  "cant_eder6_2e_con_dato" bigint, 
  "cant_eder5_10_con_dato" bigint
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

---- initial inserts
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
    SELECT "operativo","enc" FROM "tem" WHERE operativo=p_operativo AND "enc"=p_id_caso 
    ON CONFLICT DO NOTHING;
  INSERT INTO "eder2019_hogares_calculada" ("operativo","enc","hogar") 
    SELECT "operativo","enc","hogar" FROM "hogares" WHERE operativo=p_operativo AND "enc"=p_id_caso 
    ON CONFLICT DO NOTHING;
  INSERT INTO "eder2019_personas_calculada" ("operativo","enc","hogar","p0") 
    SELECT "operativo","enc","hogar","p0" FROM "personas" WHERE operativo=p_operativo AND "enc"=p_id_caso 
    ON CONFLICT DO NOTHING;
  INSERT INTO "eder2019_conyuges_calculada" ("operativo","enc","hogar","p0","conyuge") 
    SELECT "operativo","enc","hogar","p0","conyuge" FROM "conyuges" WHERE operativo=p_operativo AND "enc"=p_id_caso 
    ON CONFLICT DO NOTHING;
  INSERT INTO "eder2019_hijos_calculada" ("operativo","enc","hogar","p0","hijo") 
    SELECT "operativo","enc","hogar","p0","hijo" FROM "hijos" WHERE operativo=p_operativo AND "enc"=p_id_caso 
    ON CONFLICT DO NOTHING;
  INSERT INTO "eder2019_visitas_hogar_calculada" ("operativo","enc","hogar","visita") 
    SELECT "operativo","enc","hogar","visita" FROM "visitas_hogar" WHERE operativo=p_operativo AND "enc"=p_id_caso 
    ON CONFLICT DO NOTHING;
  INSERT INTO "eder2019_visitas_personas_calculada" ("operativo","enc","hogar","p0","visita_p") 
    SELECT "operativo","enc","hogar","p0","visita_p" FROM "visitas_personas" WHERE operativo=p_operativo AND "enc"=p_id_caso 
    ON CONFLICT DO NOTHING;
  INSERT INTO "eder2019_annios_personas_calculada" ("operativo","enc","hogar","p0","edad") 
    SELECT "operativo","enc","hogar","p0","edad" FROM "annios_personas" WHERE operativo=p_operativo AND "enc"=p_id_caso 
    ON CONFLICT DO NOTHING;
  INSERT INTO "eder2019_annios_conyuges_calculada" ("operativo","enc","hogar","p0","conyuge","edad_c") 
    SELECT "operativo","enc","hogar","p0","conyuge","edad_c" FROM "annios_conyuges" WHERE operativo=p_operativo AND "enc"=p_id_caso 
    ON CONFLICT DO NOTHING;
  INSERT INTO "eder2019_annios_hijos_calculada" ("operativo","enc","hogar","p0","hijo","edad_h") 
    SELECT "operativo","enc","hogar","p0","hijo","edad_h" FROM "annios_hijos" WHERE operativo=p_operativo AND "enc"=p_id_caso 
    ON CONFLICT DO NOTHING;
  UPDATE eder2019_annios_personas_calculada apcalc
    SET 
    	eder2_3c = ap_comp.eder2_3c
      eder3_2c = ap_comp.eder3_2c
      eder3_3c = ap_comp.eder3_3c
      eder3_4c = ap_comp.eder3_4c
      eder3_5c = ap_comp.eder3_5c
      eder3_6c = ap_comp.eder3_6c
      eder3_7c = ap_comp.eder3_7c
      eder4_2c = ap_comp.eder4_2c
      eder4_3c = ap_comp.eder4_3c
      eder5_2c = ap_comp.eder5_2c
      eder5_3c = ap_comp.eder5_3c
      eder5_3hc = ap_comp.eder5_3hc
      eder5_4c = ap_comp.eder5_4c
      eder5_5c = ap_comp.eder5_5c
      eder5_6c = ap_comp.eder5_6c
      eder5_7c = ap_comp.eder5_7c
      eder5_8c = ap_comp.eder5_8c
      eder5_9c = ap_comp.eder5_9c
      eder5_10c = ap_comp.eder5_10c
      eder6_2ac = ap_comp.eder6_2ac
      eder6_2bc = ap_comp.eder6_2bc
      eder6_2cc = ap_comp.eder6_2cc
      eder6_2dc = ap_comp.eder6_2dc
      eder6_2ec = ap_comp.eder6_2ec
      eder6_3c = ap_comp.eder6_3c
      eder7_3c = ap_comp.eder7_3c
      eder7_4c = ap_comp.eder7_4c
      eder7_5c = ap_comp.eder7_5c
      eder7_6c = ap_comp.eder7_6c
      eder7_7c = ap_comp.eder7_7c
      eder9_1c = ap_comp.eder9_1c
      eder9_2c = ap_comp.eder9_2c
      eder9_3c = ap_comp.eder9_3c
      eder11_3c = ap_comp.eder11_3c
      eder12_1ac = ap_comp.eder12_1ac
      eder12_1bc = ap_comp.eder12_1bc
      eder12_1cc = ap_comp.eder12_1cc
      eder12_1dc = ap_comp.eder12_1dc
      eder12_1ec = ap_comp.eder12_1ec
      eder12_1fc = ap_comp.eder12_1fc
      eder12_4c = ap_comp.eder12_4c
    FROM (
      SELECT operativo, enc, hogar, p0, annio, edad,
        last_agg(eder2_3) OVER (PARTITION BY operativo, enc, hogar, p0 order by edad) eder2_3c,
        last_agg(eder3_2) OVER (PARTITION BY operativo, enc, hogar, p0 order by edad) eder3_2c,
        last_agg(eder3_3) OVER (PARTITION BY operativo, enc, hogar, p0 order by edad) eder3_3c,
        last_agg(eder3_4) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder3_4c,
        last_agg(eder3_5) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder3_5c,
        last_agg(eder3_6) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder3_6c,
        last_agg(eder3_7) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder3_7c,
        last_agg(eder4_2) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder4_2c,
        last_agg(eder4_3) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder4_3c,
        last_agg(eder5_2) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_2c,
        last_agg(eder5_3) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_3c,
        last_agg(eder5_3h) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_3hc,
        last_agg(eder5_4) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_4c,
        last_agg(eder5_5) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_5c,
        last_agg(eder5_6) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_6c,
        last_agg(eder5_7) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_7c,
        last_agg(eder5_8) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_8c,
        last_agg(eder5_9) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_9c,
        last_agg(eder5_10) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_10c,
        last_agg(eder6_2a) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_2ac,
        last_agg(eder6_2b) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_2bc,
        last_agg(eder6_2c) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_2cc,
        last_agg(eder6_2d) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_2dc,
        last_agg(eder6_2e) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_2ec,
        last_agg(eder6_3) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_3c,
        last_agg(eder7_3) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder7_3c,
        last_agg(eder7_4) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder7_4c,
        last_agg(eder7_5) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder7_5c,
        last_agg(eder7_6) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder7_6c,
        last_agg(eder7_7) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder7_7c,
        last_agg(eder9_1) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder9_1c,
        last_agg(eder9_2) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder9_2c,
        last_agg(eder9_3) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder9_3c,
        last_agg(eder11_3) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder11_3c,
        last_agg(eder12_1a) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1ac,
        last_agg(eder12_1b) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1bc,
        last_agg(eder12_1c) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1cc,
        last_agg(eder12_1d) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1dc,
        last_agg(eder12_1e) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1ec,
        last_agg(eder12_1f) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1fc,
        last_agg(eder12_4) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_4c
      FROM annios_personas
    ) ap_comp
    WHERE apcalc.operativo = ap_comp.operativo AND apcalc.enc = ap_comp.enc AND apcalc.hogar = ap_comp.hogar AND apcalc.p0 = ap_comp.p0 AND apcalc.edad = ap_comp.edad;
  UPDATE eder2019_hogares_calculada
    SET 
      cant_pers = personas_agg.cant_pers,
      cant_tia = personas_agg.cant_tia,
      ultimo_p0 = personas_agg.ultimo_p0
    FROM "tem" JOIN "hogares" ON "tem"."operativo"="hogares"."operativo" AND "tem"."enc"="hogares"."enc"  
      ,LATERAL (
        SELECT
            count(nullif(true,false)) as cant_pers,
            count(nullif(CASE WHEN informado("personas"."ti1") THEN true ELSE NULL END,false)) as cant_tia,
            last_agg("personas"."p0" order by operativo,enc,hogar,p0) as ultimo_p0
        FROM "personas"
        WHERE "hogares"."operativo"="personas"."operativo" AND "hogares"."enc"="personas"."enc" AND "hogares"."hogar"="personas"."hogar"
      ) personas_agg
    WHERE "hogares"."operativo"="eder2019_hogares_calculada"."operativo" AND "hogares"."enc"="eder2019_hogares_calculada"."enc" AND "hogares"."hogar"="eder2019_hogares_calculada"."hogar" AND "tem"."operativo"=p_operativo AND "tem"."enc"=p_id_caso;
  UPDATE eder2019_personas_calculada
    SET 
      cant_cony = conyuges_agg.cant_cony,
      cant_hijo = hijos_agg.cant_hijo,
      ultimo_eder2_3 = annios_personas_agg.ultimo_eder2_3,
      cant_eder4_2y3_con_dato = annios_personas_agg.cant_eder4_2y3_con_dato,
      cant_eder6_3_con_dato = annios_personas_agg.cant_eder6_3_con_dato,
      cant_eder6_2a_con_dato = annios_personas_agg.cant_eder6_2a_con_dato,
      cant_eder6_2b_con_dato = annios_personas_agg.cant_eder6_2b_con_dato,
      cant_eder6_2c_con_dato = annios_personas_agg.cant_eder6_2c_con_dato,
      cant_eder6_2d_con_dato = annios_personas_agg.cant_eder6_2d_con_dato,
      cant_eder6_2e_con_dato = annios_personas_agg.cant_eder6_2e_con_dato,
      cant_eder5_10_con_dato = annios_personas_agg.cant_eder5_10_con_dato
    FROM "tem" JOIN "hogares" ON "tem"."operativo"="hogares"."operativo" AND "tem"."enc"="hogares"."enc" JOIN "personas" ON "hogares"."operativo"="personas"."operativo" AND "hogares"."enc"="personas"."enc" AND "hogares"."hogar"="personas"."hogar"  
      ,LATERAL (
        SELECT
            count(nullif(true,false)) as cant_cony
        FROM "conyuges"
        WHERE "personas"."operativo"="conyuges"."operativo" AND "personas"."enc"="conyuges"."enc" AND "personas"."hogar"="conyuges"."hogar" AND "personas"."p0"="conyuges"."p0"
      ) conyuges_agg
      ,LATERAL (
        SELECT
            count(nullif(true,false)) as cant_hijo
        FROM "hijos"
        WHERE "personas"."operativo"="hijos"."operativo" AND "personas"."enc"="hijos"."enc" AND "personas"."hogar"="hijos"."hogar" AND "personas"."p0"="hijos"."p0"
      ) hijos_agg
      ,LATERAL (
        SELECT
            last_agg("annios_personas"."eder2_3" order by operativo,enc,hogar,p0, edad) as ultimo_eder2_3,
            count(nullif(CASE WHEN informado("annios_personas"."eder4_2") and informado("annios_personas"."eder4_3") THEN true ELSE NULL END,false)) as cant_eder4_2y3_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_3") THEN true ELSE NULL END,false)) as cant_eder6_3_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_2a") THEN true ELSE NULL END,false)) as cant_eder6_2a_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_2b") THEN true ELSE NULL END,false)) as cant_eder6_2b_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_2c") THEN true ELSE NULL END,false)) as cant_eder6_2c_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_2d") THEN true ELSE NULL END,false)) as cant_eder6_2d_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_2e") THEN true ELSE NULL END,false)) as cant_eder6_2e_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder5_10") THEN true ELSE NULL END,false)) as cant_eder5_10_con_dato
        FROM "annios_personas"
        WHERE "personas"."operativo"="annios_personas"."operativo" AND "personas"."enc"="annios_personas"."enc" AND "personas"."hogar"="annios_personas"."hogar" AND "personas"."p0"="annios_personas"."p0"
      ) annios_personas_agg
    WHERE "personas"."operativo"="eder2019_personas_calculada"."operativo" AND "personas"."enc"="eder2019_personas_calculada"."enc" AND "personas"."hogar"="eder2019_personas_calculada"."hogar" AND "personas"."p0"="eder2019_personas_calculada"."p0" AND "tem"."operativo"=p_operativo AND "tem"."enc"=p_id_caso;
  UPDATE eder2019_tem_calculada
    SET 
      cant_hog = hogares_agg.cant_hog
    FROM "tem"  
      ,LATERAL (
        SELECT
            count(nullif(true,false)) as cant_hog
        FROM "hogares"
        WHERE "tem"."operativo"="hogares"."operativo" AND "tem"."enc"="hogares"."enc"
      ) hogares_agg
    WHERE "tem"."operativo"="eder2019_tem_calculada"."operativo" AND "tem"."enc"="eder2019_tem_calculada"."enc" AND "tem"."operativo"=p_operativo AND "tem"."enc"=p_id_caso;
  RETURN 'OK';
END;
$BODY$;
$THE_FUN$;
begin 
  -- TODO: hacer este reemplazo en JS
  execute v_sql;
  execute replace(replace(replace(
    v_sql,
    $$update_varcal_por_encuesta("p_operativo" text, "p_id_caso" text) RETURNS TEXT$$, $$update_varcal("p_operativo" text) RETURNS TEXT$$),
    $$"tem"."enc"=p_id_caso$$, $$TRUE$$),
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
$SQL_DUMP$--- generado: Wed Sep 25 2019 16:24:22 GMT-0300 (GMT-03:00)

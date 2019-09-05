do $SQL_DUMP$
 begin
----
set search_path = eder;
----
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
grant select, insert, update, references on "eder2019_annios_conyuges_calculada" to eder_owner;
grant all on "eder2019_annios_conyuges_calculada" to eder_owner;



create table "eder2019_annios_hijos_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "hijo" bigint, 
  "edad_h" bigint
, primary key ("operativo", "enc", "hogar", "p0", "hijo", "edad_h")
);
grant select, insert, update, references on "eder2019_annios_hijos_calculada" to eder_owner;
grant all on "eder2019_annios_hijos_calculada" to eder_owner;



create table "eder2019_annios_personas_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "edad" bigint
, primary key ("operativo", "enc", "hogar", "p0", "edad")
);
grant select, insert, update, references on "eder2019_annios_personas_calculada" to eder_owner;
grant all on "eder2019_annios_personas_calculada" to eder_owner;



create table "eder2019_conyuges_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "conyuge" bigint
, primary key ("operativo", "enc", "hogar", "p0", "conyuge")
);
grant select, insert, update, references on "eder2019_conyuges_calculada" to eder_owner;
grant all on "eder2019_conyuges_calculada" to eder_owner;



create table "eder2019_hijos_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "hijo" bigint
, primary key ("operativo", "enc", "hogar", "p0", "hijo")
);
grant select, insert, update, references on "eder2019_hijos_calculada" to eder_owner;
grant all on "eder2019_hijos_calculada" to eder_owner;



create table "eder2019_hogares_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "cant_pers" bigint, 
  "cant_tia" bigint
, primary key ("operativo", "enc", "hogar")
);
grant select, insert, update, references on "eder2019_hogares_calculada" to eder_owner;
grant all on "eder2019_hogares_calculada" to eder_owner;



create table "eder2019_personas_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "cant_cony" bigint, 
  "cant_hijo" bigint, 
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
grant select, insert, update, references on "eder2019_personas_calculada" to eder_owner;
grant all on "eder2019_personas_calculada" to eder_owner;



create table "eder2019_tem_calculada" (
  "operativo" text, 
  "enc" text, 
  "cant_hog" bigint
, primary key ("operativo", "enc")
);
grant select, insert, update, references on "eder2019_tem_calculada" to eder_owner;
grant all on "eder2019_tem_calculada" to eder_owner;



create table "eder2019_visitas_hogar_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "visita" bigint
, primary key ("operativo", "enc", "hogar", "visita")
);
grant select, insert, update, references on "eder2019_visitas_hogar_calculada" to eder_owner;
grant all on "eder2019_visitas_hogar_calculada" to eder_owner;



create table "eder2019_visitas_personas_calculada" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "visita_p" bigint
, primary key ("operativo", "enc", "hogar", "p0", "visita_p")
);
grant select, insert, update, references on "eder2019_visitas_personas_calculada" to eder_owner;
grant all on "eder2019_visitas_personas_calculada" to eder_owner;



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
do $SQL_ENANCE$
 begin
PERFORM enance_table('eder2019_annios_conyuges_calculada','operativo,enc,hogar,p0,conyuge,edad_c');
PERFORM enance_table('eder2019_annios_hijos_calculada','operativo,enc,hogar,p0,hijo,edad_h');
PERFORM enance_table('eder2019_annios_personas_calculada','operativo,enc,hogar,p0,edad');
PERFORM enance_table('eder2019_conyuges_calculada','operativo,enc,hogar,p0,conyuge');
PERFORM enance_table('eder2019_hijos_calculada','operativo,enc,hogar,p0,hijo');
PERFORM enance_table('eder2019_hogares_calculada','operativo,enc,hogar');
PERFORM enance_table('eder2019_personas_calculada','operativo,enc,hogar,p0');
PERFORM enance_table('eder2019_tem_calculada','operativo,enc');
PERFORM enance_table('eder2019_visitas_hogar_calculada','operativo,enc,hogar,visita');
PERFORM enance_table('eder2019_visitas_personas_calculada','operativo,enc,hogar,p0,visita_p');
end
$SQL_ENANCE$;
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
  --Los inserts siguientes tienen que ir acá porque esta funcion es la que se va a correr 
  -- cuando se ingrese/guarde una encuesta nueva (update_varcal_por_encuesta), ya que cuando se guarda 
  -- una nueva encuesta se consiste, y el consistir llama a esta función, pero como la encuesta es nueva
  -- los registros de la tabla "encuesta_calculada" no existen, entonces se deben insertar
  -- TODO: el delete es para poder usar esta misma funcion cuando la encuesta no es nueva, mejorar poniendole
  -- a los inserts una condición, por ej ON CONFLICT DO NOTHING/UPDATE , para sacar los delete
  -- en update_varcal comentamos inserts y deletes porque se asume que están todas las encuestas
  -- reflejadas en la tabla calculada, porque al presionar "devolver" en una encuesta la misma se consiste y se
  -- agrega en calculadas si no existe (ver comentario de mas arriba)
  -- ojo!! En eder no tenemos la funcionalidad de que toda encuesta se consista automaticamente al salir
  -- Pero ojo, además, en Eder aveces se borran encuestas viejas y siempre llegan nuevas por lo que habría que dejar estos delete e inserts
    DELETE FROM "eder2019_tem_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_hogares_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_personas_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_conyuges_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_hijos_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_visitas_hogar_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_visitas_personas_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_annios_personas_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_annios_conyuges_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_annios_hijos_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    ----
    INSERT INTO "eder2019_tem_calculada" ("operativo","enc") SELECT "operativo","enc" FROM "tem" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_hogares_calculada" ("operativo","enc","hogar") SELECT "operativo","enc","hogar" FROM "hogares" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_personas_calculada" ("operativo","enc","hogar","p0") SELECT "operativo","enc","hogar","p0" FROM "personas" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_conyuges_calculada" ("operativo","enc","hogar","p0","conyuge") SELECT "operativo","enc","hogar","p0","conyuge" FROM "conyuges" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_hijos_calculada" ("operativo","enc","hogar","p0","hijo") SELECT "operativo","enc","hogar","p0","hijo" FROM "hijos" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_visitas_hogar_calculada" ("operativo","enc","hogar","visita") SELECT "operativo","enc","hogar","visita" FROM "visitas_hogar" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_visitas_personas_calculada" ("operativo","enc","hogar","p0","visita_p") SELECT "operativo","enc","hogar","p0","visita_p" FROM "visitas_personas" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_annios_personas_calculada" ("operativo","enc","hogar","p0","edad") SELECT "operativo","enc","hogar","p0","edad" FROM "annios_personas" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_annios_conyuges_calculada" ("operativo","enc","hogar","p0","conyuge","edad_c") SELECT "operativo","enc","hogar","p0","conyuge","edad_c" FROM "annios_conyuges" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_annios_hijos_calculada" ("operativo","enc","hogar","p0","hijo","edad_h") SELECT "operativo","enc","hogar","p0","hijo","edad_h" FROM "annios_hijos" WHERE operativo=p_operativo AND "enc"=p_id_caso;
  UPDATE annios_personas
    SET 
      cant_cony_annio = annios_conyuges_agg.cant_cony_annio
    FROM "tem"
      ,LATERAL (
        SELECT
            count(nullif(true,false)) as cant_cony_annio
        FROM "tem"
      ) annios_conyuges_agg
    WHERE "personas"."operativo"="annios_personas"."operativo" AND "personas"."enc"="annios_personas"."enc" AND "personas"."hogar"="annios_personas"."hogar" AND "personas"."p0"="annios_personas"."p0";
  UPDATE eder2019_hogares_calculada
    SET 
      cant_pers = personas_agg.cant_pers,
      cant_tia = personas_agg.cant_tia
    FROM "tem" JOIN "hogares" ON "tem"."operativo"="hogares"."operativo" AND "tem"."enc"="hogares"."enc" JOIN "personas" ON "hogares"."operativo"="personas"."operativo" AND "hogares"."enc"="personas"."enc" AND "hogares"."hogar"="personas"."hogar"
      ,LATERAL (
        SELECT
            count(nullif(true,false)) as cant_pers,
            count(nullif(CASE WHEN informado("personas"."ti1") THEN true ELSE NULL END,false)) as cant_tia
        FROM "tem" JOIN "hogares" ON "tem"."operativo"="hogares"."operativo" AND "tem"."enc"="hogares"."enc" JOIN "personas" ON "hogares"."operativo"="personas"."operativo" AND "hogares"."enc"="personas"."enc" AND "hogares"."hogar"="personas"."hogar"
        --WHERE/*this dont work -- this.relVarPKsConditions(involvedTDs[0], involvedTDs[involvedTDs.length-1])*/
      ) personas_agg
    WHERE "hogares"."operativo"="eder2019_hogares_calculada"."operativo" AND "hogares"."enc"="eder2019_hogares_calculada"."enc" AND "hogares"."hogar"="eder2019_hogares_calculada"."hogar";
  UPDATE eder2019_personas_calculada
    SET 
      cant_cony = conyuges_agg.cant_cony,
      cant_hijo = hijos_agg.cant_hijo,
      cant_eder4_2y3_con_dato = annios_personas_agg.cant_eder4_2y3_con_dato,
      cant_eder6_3_con_dato = annios_personas_agg.cant_eder6_3_con_dato,
      cant_eder6_2a_con_dato = annios_personas_agg.cant_eder6_2a_con_dato,
      cant_eder6_2b_con_dato = annios_personas_agg.cant_eder6_2b_con_dato,
      cant_eder6_2c_con_dato = annios_personas_agg.cant_eder6_2c_con_dato,
      cant_eder6_2d_con_dato = annios_personas_agg.cant_eder6_2d_con_dato,
      cant_eder6_2e_con_dato = annios_personas_agg.cant_eder6_2e_con_dato,
      cant_eder5_10_con_dato = annios_personas_agg.cant_eder5_10_con_dato
    FROM "tem" JOIN "hogares" ON "tem"."operativo"="hogares"."operativo" AND "tem"."enc"="hogares"."enc" JOIN "personas" ON "hogares"."operativo"="personas"."operativo" AND "hogares"."enc"="personas"."enc" AND "hogares"."hogar"="personas"."hogar" JOIN "annios_personas" ON "personas"."operativo"="annios_personas"."operativo" AND "personas"."enc"="annios_personas"."enc" AND "personas"."hogar"="annios_personas"."hogar" AND "personas"."p0"="annios_personas"."p0"
      ,LATERAL (
        SELECT
            count(nullif(true,false)) as cant_cony
        FROM "tem"
      ) conyuges_agg
      ,LATERAL (
        SELECT
            count(nullif(true,false)) as cant_hijo
        FROM "tem"
      ) hijos_agg
      ,LATERAL (
        SELECT
            count(nullif(CASE WHEN informado("annios_personas"."eder4_2") and informado("annios_personas"."eder4_3") THEN true ELSE NULL END,false)) as cant_eder4_2y3_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_3") THEN true ELSE NULL END,false)) as cant_eder6_3_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_2a") THEN true ELSE NULL END,false)) as cant_eder6_2a_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_2b") THEN true ELSE NULL END,false)) as cant_eder6_2b_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_2c") THEN true ELSE NULL END,false)) as cant_eder6_2c_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_2d") THEN true ELSE NULL END,false)) as cant_eder6_2d_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_2e") THEN true ELSE NULL END,false)) as cant_eder6_2e_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder5_10") THEN true ELSE NULL END,false)) as cant_eder5_10_con_dato
        FROM "tem" JOIN "hogares" ON "tem"."operativo"="hogares"."operativo" AND "tem"."enc"="hogares"."enc" JOIN "personas" ON "hogares"."operativo"="personas"."operativo" AND "hogares"."enc"="personas"."enc" AND "hogares"."hogar"="personas"."hogar" JOIN "annios_personas" ON "personas"."operativo"="annios_personas"."operativo" AND "personas"."enc"="annios_personas"."enc" AND "personas"."hogar"="annios_personas"."hogar" AND "personas"."p0"="annios_personas"."p0"
        --WHERE/*this dont work -- this.relVarPKsConditions(involvedTDs[0], involvedTDs[involvedTDs.length-1])*/
      ) annios_personas_agg
    WHERE "personas"."operativo"="eder2019_personas_calculada"."operativo" AND "personas"."enc"="eder2019_personas_calculada"."enc" AND "personas"."hogar"="eder2019_personas_calculada"."hogar" AND "personas"."p0"="eder2019_personas_calculada"."p0";
  UPDATE eder2019_tem_calculada
    SET 
      cant_hog = hogares_agg.cant_hog
    FROM "tem"
      ,LATERAL (
        SELECT
            count(nullif(true,false)) as cant_hog
        FROM "tem"
      ) hogares_agg
    WHERE "tem"."operativo"="eder2019_tem_calculada"."operativo" AND "tem"."enc"="eder2019_tem_calculada"."enc";
  RETURN 'OK';
END;
$BODY$;
$THE_FUN$;
begin 
  -- TODO: hacer este reemplazo en JS
  execute v_sql;
  execute replace(replace(replace(replace(replace(
    v_sql,
    $$update_varcal_por_encuesta("p_operativo" text, "p_id_caso" text) RETURNS TEXT$$, $$update_varcal("p_operativo" text) RETURNS TEXT$$),
    $$"tem"."enc"=p_id_caso$$, $$TRUE$$),
    $$id_caso=p_id_caso$$, $$TRUE$$),
    $$DELETE FROM$$, $$--DELETE FROM$$),
    $$INSERT INTO$$, $$--INSERT INTO$$);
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
$SQL_DUMP$--- generado: Tue Sep 03 2019 15:10:05 GMT-0300 (Argentina Standard Time)

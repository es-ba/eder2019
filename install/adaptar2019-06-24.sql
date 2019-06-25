set role eder2019_owner;
set search_path=eder;

/*
alter table "personal" add unique ("persona", "rol");
alter table "tem" add constraint "tem pertem REL" foreign key ("carga_persona", "carga_rol") references "personal" ("persona", "rol")  on update cascade;
*/

alter table tem add column p_rea          bigint;
alter table tem add column p_norea        text;
alter table tem add column p_cant_hogares bigint;
alter table tem add column p_rea_p        bigint;
alter table tem add column p_norea_p      text;
alter table tem add column p_cant_p       bigint;
alter table tem add column p_sexo_sel     text;
alter table tem add column p_cohorte_sel  text;
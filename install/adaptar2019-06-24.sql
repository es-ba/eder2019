set role eder2019_owner;
set search_path=eder;

/*
alter table "personal" add unique ("persona", "rol");
alter table "tem" add constraint "tem pertem REL" foreign key ("carga_persona", "carga_rol") references "personal" ("persona", "rol")  on update cascade;
*/

alter table tem add column rea          bigint;
alter table tem add column norea        text;
alter table tem add column cant_hogares bigint;
alter table tem add column rea_p        bigint;
alter table tem add column norea_p      text;
alter table tem add column cant_p       bigint;
alter table tem add column sexo_sel     text;
alter table tem add column cohorte_sel  text;
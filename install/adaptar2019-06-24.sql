set role eder2019_owner;
set search_path=eder;

alter table "personal" add unique ("persona", "rol");
alter table "tem" add constraint "tem pertem REL" foreign key ("carga_persona", "carga_rol") references "personal" ("persona", "rol")  on update cascade;
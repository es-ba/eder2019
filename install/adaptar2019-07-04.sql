set search_path = eder;
set role to eder2019_owner;

grant select, insert, update, delete on "bitacora" to eder2019_admin;


alter table "tem" drop constraint "tem pertem REL";

alter table "tem" add constraint "tem peronal_rol REL" foreign key ("carga_persona", "carga_rol") references "personal_rol" ("persona", "rol")  on update cascade;

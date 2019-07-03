alter table "tem" drop constraint "tem pertem REL";

alter table "tem" add constraint "tem per_rol REL" foreign key ("carga_persona", "carga_rol") references "personal_rol" ("persona", "rol")  on update cascade;

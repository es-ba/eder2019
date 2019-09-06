set role to eder_owner;

set search_path = eder;

create table "tem_estados" (
  "operativo" text, 
  "carga_fecha" date, 
  "carga_persona" integer, 
  "enc" text, 
  "carga_rol" text
, primary key ("operativo", "carga_fecha", "carga_persona", "enc")
);
grant select, insert, update, delete on "tem_estados" to eder_user;
grant all on "tem_estados" to eder_owner;

insert into tem_estados (operativo, carga_persona, carga_rol, carga_fecha, enc)
  select operativo, carga_persona, carga_rol, carga_fecha, enc
    from tem
    where carga_persona is not null and carga_fecha is not null;

alter table "tem_estados" add constraint "operativo<>''" check ("operativo"<>'');
alter table "tem_estados" add constraint "enc<>''" check ("enc"<>'');
alter table "tem_estados" add constraint "carga_rol<>''" check ("carga_rol"<>'');

alter table "tem_estados" add constraint "tem_estados tem REL" foreign key ("operativo", "enc") references "tem" ("operativo", "enc")  on update cascade;
alter table "tem_estados" add constraint "tem_estados roles REL" foreign key ("carga_rol") references "roles" ("rol")  on update cascade;
alter table "tem_estados" add constraint "tem_estados personal REL" foreign key ("carga_persona") references "personal" ("persona")  on update cascade;

create index "operativo,enc 4 tem_estados IDX" ON "tem_estados" ("operativo", "enc");
create index "carga_rol 4 tem_estados IDX" ON "tem_estados" ("carga_rol");
create index "carga_persona 4 tem_estados IDX" ON "tem_estados" ("carga_persona");

select enance_table('tem_estados','operativo,carga_fecha,carga_persona,enc');

alter table personal add column   "recepcionista" integer;
alter table "personal" add constraint "personal recepcionista REL" foreign key ("recepcionista") references "personal" ("persona")  on update cascade;
create index "recepcionista 4 personal IDX" ON "personal" ("recepcionista");

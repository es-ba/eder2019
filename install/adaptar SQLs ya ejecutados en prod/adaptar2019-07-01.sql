set search_path=eder;
set role eder2019_owner;

create table "tipos_estados" (
  "tipo_estado" text
, primary key ("tipo_estado")
);

alter table roles alter rol drop default;

insert into "roles" (rol) values ('supervisor');

insert into "tipos_estados" ("tipo_estado") values
('asignado'),
('cargado'),
('descargado'),
('verificado');
grant select, insert, update, delete on "tipos_estados" to eder_user;
grant all on "tipos_estados" to eder2019_owner;
alter table "tipos_estados" add constraint "tipo_estado<>''" check ("tipo_estado"<>'');

alter table estados drop column en_dispositivo;
alter table estados drop column es_carga;
alter table estados add column rol text;
alter table estados add column tipo_estado text;

alter table "estados" add constraint "estados tipos_estados REL" foreign key ("tipo_estado") references "tipos_estados" ("tipo_estado")  on update cascade;
alter table "estados" add constraint "estados roles REL" foreign key ("rol") references "roles" ("rol")  on update cascade;

update estados set rol = 'encuestador' where estado in ('enc_asignado','enc_cargado', 'enc_descargado', 'enc_verificado');
update estados set rol = 'recuperador' where estado in ('rec_asignado','rec_cargado', 'rec_descargado', 'rec_verificado');
update estados set rol = 'supervisor' where estado in ('sup_asignado','sup_verificado');

update estados set tipo_estado = 'asignado' where estado in ('enc_asignado', 'rec_asignado', 'sup_asignado');
update estados set tipo_estado = 'cargado' where estado in ('enc_cargado', 'rec_cargado');
update estados set tipo_estado = 'descargado' where estado in ('enc_descargado', 'rec_descargado');
update estados set tipo_estado = 'verificado' where estado in ('enc_verificado', 'rec_verificado', 'sup_verificado');

--personal_rol
set role to eder2019_owner;
set search_path = "eder";

create table "personal_rol" (
  "persona" integer, 
  "rol" text
, primary key ("persona", "rol")
);
grant select, insert, update, delete on "personal_rol" to eder2019_admin;
grant all on "personal_rol" to eder_owner;

alter table "personal_rol" add constraint "rol<>''" check ("rol"<>'');
alter table "personal_rol" add constraint "personal_rol personal REL" foreign key ("persona") references "personal" ("persona")  on update cascade;
alter table "personal_rol" add constraint "personal_rol roles REL" foreign key ("rol") references "roles" ("rol")  on update cascade;
create index "persona 4 personal_rol IDX" ON "personal_rol" ("persona");
create index "rol 4 personal_rol IDX" ON "personal_rol" ("rol");
do $SQL_ENANCE$
 begin
PERFORM enance_table('personal_rol','persona,rol');
 end
$SQL_ENANCE$;

----
insert into personal_rol (persona, rol)
  select persona, rol
   from personal
  order by persona;
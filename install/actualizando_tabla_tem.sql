set role to eder2019_owner;
set search_path=eder;
ALTER TABLE eder.hogares DROP CONSTRAINT "hogares tem REL";
drop table eder.tem;
create table "tem" (
  "operativo" text, 
  "id_caso" text, 
  "lote" integer, 
  "semana" integer, 
  "periodicidad" text, 
  "participacion" integer, 
  "reserva" text, 
  "areaup" text, 
  "rotacion_etoi" integer, 
  "rotacion_eah" integer, 
  "trimestre" integer, 
  "procedencia" text, 
  "tipoviviendaparticular" text, 
  "sel_etoi_villa" integer, 
  "marco" integer, 
  "zona" integer, 
  "codpos" integer, 
  "area" integer, 
  "comuna" integer, 
  "dominio" integer, 
  "estrato_ing" integer, 
  "fraccion" integer, 
  "radio" integer, 
  "manzana" integer, 
  "clado" integer, 
  "id_marco" bigint, 
  "ccodigo" integer, 
  "cnombre" text, 
  "nrocatastral" integer, 
  "piso" text, 
  "cuerpo" text, 
  "departamento" text, 
  "habitacion" text, 
  "barrio" text, 
  "obs" text
, primary key ("operativo", "id_caso")
, CONSTRAINT "id_caso<>''" CHECK (id_caso <> ''::text)
, CONSTRAINT "operativo<>''" CHECK (operativo <> ''::text)
);

grant select, insert, update, delete on "tem" to eder2019_admin;
grant all on "tem" to eder_owner;

--alter table "tem" add constraint "operativo<>''" check ("operativo"<>'');
alter table "tem" alter column "operativo" set not null;
--alter table "tem" add constraint "id_caso<>''" check ("id_caso"<>'');
alter table "tem" alter column "id_caso" set not null;
alter table "tem" alter column "lote" set not null;
alter table "tem" add constraint "periodicidad<>''" check ("periodicidad"<>'');
alter table "tem" add constraint "reserva<>''" check ("reserva"<>'');
alter table "tem" add constraint "areaup<>''" check ("areaup"<>'');
alter table "tem" add constraint "procedencia<>''" check ("procedencia"<>'');
alter table "tem" add constraint "tipoviviendaparticular<>''" check ("tipoviviendaparticular"<>'');
alter table "tem" alter column "codpos" SET not null;
alter table "tem" alter column "comuna" set not null;
alter table "tem" alter column "fraccion" set not null;
alter table "tem" alter column "radio" set not null;
alter table "tem" alter column "manzana" set not null;
alter table "tem" alter column "clado" set not null;
alter table "tem" alter column "id_marco" set not null;
alter table "tem" alter column "ccodigo" set not null;
alter table "tem" add constraint "cnombre<>''" check ("cnombre"<>'');
alter table "tem" alter column "cnombre" set not null;
alter table "tem" alter column "nrocatastral" set not null;
alter table "tem" add constraint "piso<>''" check ("piso"<>'');
alter table "tem" alter column "piso" set not null;
alter table "tem" add constraint "cuerpo<>''" check ("cuerpo"<>'');
alter table "tem" add constraint "departamento<>''" check ("departamento"<>'');
alter table "tem" add constraint "habitacion<>''" check ("habitacion"<>'');
alter table "tem" add constraint "barrio<>''" check ("barrio"<>'');
alter table "tem" alter column "barrio" set not null;
alter table "tem" add constraint "obs<>''" check ("obs"<>'');


CREATE TRIGGER changes_trg
  AFTER INSERT OR UPDATE OR DELETE
  ON eder.tem
  FOR EACH ROW
  EXECUTE PROCEDURE his.changes_trg('operativo,id_caso');

ALTER TABLE eder.hogares
  ADD CONSTRAINT "hogares tem REL" FOREIGN KEY (operativo, id_caso)
      REFERENCES eder.tem (operativo, id_caso) MATCH SIMPLE
      ON UPDATE CASCADE ON DELETE NO ACTION;


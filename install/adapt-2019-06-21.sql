set role eder2019_owner;
set search_path=eder;

alter table estados add column "orden" integer;
alter table estados add column "editable" boolean;
alter table estados add column "en_dispositivo" boolean;
alter table estados add column "es_carga" boolean;

delete from estados where estado in ('en_ingreso', 'fin_ingreso','procesamiento');


insert into "estados" ("estado", "orden", "nombre", "editable", "en_dispositivo", "es_carga") values
('enc_asignado', '  22', 'asignado para encuestador', 'false', 'false','false'),
('enc_verificado', '  27', 'verificada la tarea del encuestador', 'false', 'false','false'),
('rec_asignado', '  32', 'asignado para recuperador', 'false', 'false','false'),
('rec_cargado', '  33', 'cargado en recuperador', 'false', 'true', 'true'),
('rec_descargado', '  35', 'descargado desde recuperador', 'true', 'false','false' ),
('rec_verificado', '  37', 'verificada la tarea del recuperador', 'false', 'false', 'false'),
('sup_asignado', '  42', 'asignado para supervisor', 'false', 'false', 'true'),
('sup_verificado', '  49', 'verificada la tarea del supervisor', 'false', 'false', 'false'),
('procesamiento', '  70', 'procesamiento', 'false', 'false', 'false');

update estados 
  set (estado,
      orden,
      editable,
      en_dispositivo, 
      es_carga) =
     (case estado when 'descargado' then 'enc_descargado' when 'cargado' then  'enc_cargado' end,
      case estado when 'descargado' then 25 when 'cargado' then  23 end,
      case estado when 'descargado' then true when 'cargado' then  false end , 
      case estado when 'descargado' then false when 'cargado' then  true end , 
      case estado when 'descargado' then false when 'cargado' then  true end) 
 where estado in ('descargado', 'cargado')     ;

select enance_table('estados','estado');


alter table tem_estados add column "estado" text;
alter table tem_estados add column "cuando" timestamp;

alter table tem_estados DROP CONSTRAINT tem_estados_pkey;

update tem_estados
  set estado = 'enc_cargado', cuando = carga_fecha;

alter table tem_estados add primary key ("operativo", "estado", "enc", "cuando")

/* 
en producción- Actualizamos el campo estado=cargado, no fue necesario actualizar dispositivo porque las encuestas fueron nuevamente cargadas, 
lo corroboramos consultando la tabla his.changes 
 y con el update cascade de la tabla estados se actualizaría posteriormente la tem con el nuevo nombre de estado.
- Pendiente en producción:  nos resta  actualizar en produccion casos en la tem donde nos falta información de la asignación 
  update tem
  set estado = 'cargado' / descargado según disposito='cargado' y estado=descargado
*/  

--PENDIENTES 
--1-falta agregar un trigger que actualice tem_estados(sincronización de tem_estados con tem -inserts) .
--2 En los procesos de carga y descarga hacer referencia a los nuevos estados.
set role eder2019_owner;
set search_path=eder;

alter table estados add column "orden" integer;
alter table estados add column "nombre" text;
alter table estados add column "editable" boolean;
alter table estados add column "en_dispositivo" boolean;
alter table "estados" add constraint "estado<>''" check ("estado"<>'');
alter table "estados" add constraint "nombre<>''" check ("nombre"<>'');

insert into "estados" ("estado", "orden", "nombre", "editable", "en_dispositivo") values
('enc_asignado', '  22', 'asignado para encuestador', 'false', 'false'),
('enc_verificado', '  27', 'verificada la tarea del encuestador', 'false', 'false'),
('rec_asignado', '  32', 'asignado para recuperador', 'false', 'false'),
('rec_cargado', '  33', 'cargado en recuperador', 'false', 'true'),
('rec_descargado', '  35', 'descargado desde recuperador', 'true', 'false'),
('rec_verificado', '  37', 'verificada la tarea del recuperador', 'false', 'false'),
('sup_asignado', '  42', 'asignado para supervisor', 'false', 'false'),
('sup_verificado', '  49', 'verificada la tarea del supervisor', 'false', 'false'),
('procesamiento', '  70', 'procesamiento', 'false', 'false');


update estados 
  set (estado,orden, editable, en_dispositivo, es_carga) = case estado 
    when 'descargado' then ('enc_descargado',25,true, false, false)  
    when 'cargado'    then ('enc_cargado'   ,23,false, true, true )  
  end;

select enance_table('estados','estado');


alter table tem_estados add column "estado" text;
alter table tem_estados add column "cuando" timestamp;

alter table tem_estados drop primary key;

update tem_estados
  set estado = 'enc_cargado', cuando = carga_fecha;

alter table tem_estados add primary key ("operativo", "estado", "enc", "cuando")

update tem
  set estado = 'cargado' / descargado según disposito='cargado' y estado=descargado
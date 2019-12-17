set search_path = eder;
set role to eder2019_owner;

-- para seteo previo de encuestador y recuperador
select count(*) --1828
from tem
where cod_enc is null and rea is not null -- and estado like 'enc_%' 

-- para seteo previo de encuestador, recuperador
--Ejecutado 26/07/2019
select * from tem
where estado ilike 'enc_%' and cod_enc is null and carga_rol='encuestador' and carga_persona is not null and rea is not null
order by carga_fecha desc;
--901 filas
update tem 
  set cod_enc= carga_persona
  where estado ilike 'enc_%' and cod_enc is null and carga_rol='encuestador' and carga_persona is not null and rea is not null;
--UPDATE 873
select * from tem
where estado ilike 'rec%' and cod_recu is null and carga_rol='recuperador' and carga_persona is not null and rea is not null
order by carga_fecha desc;
--491 filas
update tem 
  set cod_recu= carga_persona
  where estado ilike 'rec_%' and cod_recu is null and carga_rol='recuperador' and carga_persona is not null and rea is not null;
--UPDATE 491
-- para seteo cod_sup
select * 
  from tem
  where estado ilike 'sup_%' and cod_sup is null and carga_rol='supervisor' and carga_persona is not null and rea is not null
  order by carga_fecha desc;
--154 rows, desde 05 al 25 de Julio 

update tem 
  set cod_sup= carga_persona
  where estado ilike 'sup_%' and cod_sup is null and carga_rol='supervisor' and carga_persona is not null and rea is not null;
--UPDATE 154

-- casos a setear utilizando tem_estados
-- ejecutado el 30/07/2019
with aux as (
  select estado, enc, cuando, carga_persona,last_value(carga_persona) over (partition by  enc, carga_rol order by enc,carga_rol,cuando ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)  last_per
    from tem_estados 
    where carga_fecha is not null and carga_rol='encuestador'
    order by enc, cuando desc 
), aux2 as(  
  select enc, max( last_per) enc_per
    from  aux
    group by enc
)
--select tem.enc, tem.cod_enc, tem.cod_recu,enc_per
--  from aux2 join tem on tem.enc=aux2.enc 
update tem
  set cod_enc= enc_per 
  from aux2
  where tem.enc= aux2.enc and tem.cod_enc is null  and enc_per is not null and rea is not null; --UPDATE 1096

select enc, lote, estado, rea  --6 PENDIENTES DE SETEO DE COD_ENC
from tem where tem.cod_enc is null  and rea is not null;
enc    lote estado    rea
"409603"    96    "enc_descargado"    "1"
"409602"    96    "enc_descargado"    "1"
"409607"    96    "enc_descargado"    "1"
"409601"    96    "enc_descargado"    "2"
"409604"    96    "enc_descargado"    "2"
"409605"    96    "enc_descargado"    "1"
select * from his.changes 
where cha_new_pk->>'enc' like '4096%' and cha_table='tem' and cha_column in('carga_persona', 'carga_rol', 'estado','carga_fecha')
order by cha_new_pk->>'enc', cha_when desc

select * from tem where 
enc like '4096%';
-- Lote 96, corresponde a encuestas usadas como de prueba, cuando en realidad no lo eran
--Flor pide pasar a a enc-disponible y borrar datos 
select count(*) filter (where tem.cod_enc is not null  and rea is not null) sin_enc, count(*) filter ( where rea is not null) empezadas from tem  ;
--1974,1980

with aux as (
  select estado, enc, cuando, carga_persona,last_value(carga_persona) over (partition by  enc, carga_rol order by enc,carga_rol,cuando ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)  last_per
    from tem_estados 
    where carga_fecha is not null and carga_rol='recuperador'
    order by enc, cuando desc 
), aux2 as(  
  select enc, max( last_per) recu_per
    from  aux
    group by enc
)
--select tem.enc, tem.cod_enc, tem.cod_recu,recu_per
--  from aux2 join tem on tem.enc=aux2.enc 
update tem
  set cod_recu= recu_per 
  from aux2
  where tem.enc= aux2.enc and tem.cod_recu is null  and recu_per is not null and rea is not null;
--UPDATE 1404  

--2019-08-01
-- borro seteo erroneo de cod_recu
with con_recuperacion as( select distinct enc -- , carga_rol, carga_persona, carga_fecha,estado  
     from tem_estados where estado ilike 'rec%'  and carga_rol is not null and carga_persona is not null and carga_fecha is not null)
--select t.enc, t.estado, t.cod_recu, t.rea 
--from tem t where cod_recu is not null and not exists (select * from con_recuperacion r where r.enc=t.enc )
update tem t
  set cod_recu= null
  where rea is not null and t.cod_recu is not null and  not exists (select * from con_recuperacion r where r.enc=t.enc )
--UPDATE 1436 Query returned successfully in 1 secs 192 msec.
with aux as (
  select estado, enc, cuando, carga_persona,
    last_value(carga_persona) over (partition by  enc, carga_rol order by enc,carga_rol,cuando ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)  recu_per,
    last_value(cuando) over (partition by  enc, carga_rol order by enc,carga_rol,cuando ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)  last_when
    from tem_estados 
    where carga_fecha is not null and carga_rol='recuperador'
    order by enc, cuando desc 
), aux2 as(  
  select * 
    from  aux
    where cuando=last_when
)   --select enc, count(*) from aux2 group by 1 order by enc -- quedan un registro por encuesta
/*
select tem.enc, tem.cod_enc, tem.cod_recu,recu_per, tem.carga_rol,tem.carga_persona, tem.carga_fecha, tem.estado
  from tem join aux2 on tem.enc=aux2.enc  
  where rea is not null and cod_recu is distinct from recu_per
*/ 
update tem t
  set cod_recu= recu_per 
  from aux2
  where t.enc= aux2.enc and t.cod_recu is not null and recu_per is not null and rea is not null and cod_recu is distinct from recu_per;
--671 modificadas
----Fin seteo hacia atras!!!


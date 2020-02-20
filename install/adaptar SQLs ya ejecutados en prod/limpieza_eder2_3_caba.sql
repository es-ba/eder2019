set search_path=eder, dbo, comun;
select * from annios_personas
limit 10; 
select operativo,enc, hogar, p0, max(eder2_3)
    , count(*) filter (where eder2_3=1)cant_1 
    , min(edad) filter (where eder2_3=1) min_edad
    , json_agg( edad ) filter (where eder2_3=1 ) edades_con_1
  into eder.limpieza_eder2_3_caba  --resguardo lo que se va a borrar
  from  annios_personas
  group by 1,2,3,4
  having max(eder2_3)=1 and count(case when eder2_3=1 then 1 else null end )>1;
Successfully run. Total query runtime: 72 msec.
--SELECT 69 Query returned successfully in 220 msec. 

--Registros a borrar
--select sum(json_array_length(edades_con_1)-1) from limpieza_eder2_3_caba --198 registros a borrar
--query
select json_array_length(edades_con_1)-1,* 
from annios_personas a
  join limpieza_eder2_3_caba l on a.operativo=l.operativo and a.enc=l.enc and a.hogar=l.hogar and a.p0= l.p0
  where  edad>min_edad and eder2_3=1
order by 2,3,4,6;
--limpieza
update annios_personas a
set eder2_3= null
from limpieza_eder2_3_caba l
where a.operativo=l.operativo and a.enc=l.enc and a.hogar=l.hogar and a.p0= l.p0
 and edad>min_edad and eder2_3=1;
--UPDATE 198  Query returned successfully in 208 msec.
  
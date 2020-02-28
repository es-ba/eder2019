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

-------------------------------------------------------
--reticion caba
--20/02/2020 casos con repeticiones consecutivas en caba y presencia residencia en no-caba
with repetido as (
select operativo,enc, hogar, p0, max(eder2_3)
    , count(*) filter (where eder2_3=1)cant_caba 
    , count(*) filter (where eder2_3>1)cant_no_caba 
    , min(edad) filter (where eder2_3=1) min_edad
    , json_agg( edad ) filter (where eder2_3>1 ) edades_no_caba
    , json_agg( edad ) filter (where eder2_3=1 ) edades_caba
  from  annios_personas
  group by 1,2,3,4
)
select * from repetido
where  cant_caba-cant_no_caba>1;

--repetidos etapa1
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='400506' and hogar=1 and p0=1 and edad>15;

update annios_personas a set eder2_3=null where operativo='eder2019' and enc='403508' and hogar=1 and p0=1 and edad>2;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='403510' and hogar=1 and p0=1 and edad>1;


update annios_personas a set eder2_3=null where operativo='eder2019' and enc='406401' and hogar=1 and p0=1 and edad>27;

update annios_personas a set eder2_3=null where operativo='eder2019' and enc='406909' and hogar=1 and p0=1 and edad>3;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='408401' and hogar=1 and p0=2 and edad>19;

update annios_personas a set eder2_3=null where operativo='eder2019' and enc='410608' and hogar=1 and p0=1 and edad>6;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='410609' and hogar=1 and p0=1 and edad>11;

update annios_personas a set eder2_3=null where operativo='eder2019' and enc='413103' and hogar=1 and p0=1 and edad>6;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='413104' and hogar=1 and p0=1 and edad>18;


update annios_personas a set eder2_3=null where operativo='eder2019' and enc='415102' and hogar=1 and p0=1 and edad>19;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='415104' and hogar=1 and p0=1 and edad>17;

update annios_personas a set eder2_3=null where operativo='eder2019' and enc='416606' and hogar=1 and p0=2 and edad>17;

update annios_personas a set eder2_3=null where operativo='eder2019' and enc='417310' and hogar=1 and p0=1 and edad>18;
----
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='403606' and hogar=1 and p0=1 and edad>23 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='403609' and hogar=1 and p0=1 and edad>50 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='406401' and hogar=1 and p0=1 and edad>39 and eder2_3 is not null;



update annios_personas a set eder2_3=null where operativo='eder2019' and enc='410301' and hogar=1 and p0=1 and edad>18 and eder2_3 is not null;


update annios_personas a set eder2_3=null where operativo='eder2019' and enc='412505' and hogar=1 and p0=1 and edad>11 and eder2_3 is not null;


update annios_personas a set eder2_3=null where operativo='eder2019' and enc='413306' and hogar=1 and p0=1 and edad>12 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='413410' and hogar=1 and p0=1 and edad>33 and eder2_3 is not null;


update annios_personas a set eder2_3=null where operativo='eder2019' and enc='416601' and hogar=1 and p0=1 and edad>32 and eder2_3 is not null;

update annios_personas a set eder2_3=null where operativo='eder2019' and enc='416612' and hogar=1 and p0=2 and edad>34 and eder2_3 is not null;

update annios_personas a set eder2_3=null where operativo='eder2019' and enc='419003' and hogar=1 and p0=1 and edad>12 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='419008' and hogar=1 and p0=2 and edad>27 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='421608' and hogar=1 and p0=2 and edad>32 and eder2_3 is not null;

update annios_personas a set eder2_3=null where operativo='eder2019' and enc='423202' and hogar=1 and p0=4 and edad>30 and eder2_3 is not null;

-----etapa2 27/02/2020
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='423306' and hogar=1 and p0=1 and edad>22 and eder2_3 is not null;



update annios_personas a set eder2_3=null where operativo='eder2019' and enc='428401' and hogar=1 and p0=1 and edad>1 and eder2_3 is not null;



update annios_personas a set eder2_3=null where operativo='eder2019' and enc='430109' and hogar=1 and p0=1 and edad>4 and eder2_3 is not null;

update annios_personas a set eder2_3=null where operativo='eder2019' and enc='431401' and hogar=1 and p0=2 and edad>25 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='431804' and hogar=1 and p0=1 and edad>19 and eder2_3 is not null;


update annios_personas a set eder2_3=null where operativo='eder2019' and enc='423302' and hogar=1 and p0=1 and edad>26 and eder2_3 is not null;



update annios_personas a set eder2_3=null where operativo='eder2019' and enc='427706' and hogar=1 and p0=1 and edad>19 and eder2_3 is not null;



update annios_personas a set eder2_3=null where operativo='eder2019' and enc='429605' and hogar=1 and p0=1 and edad>30 and eder2_3 is not null;




update annios_personas a set eder2_3=null where operativo='eder2019' and enc='433005' and hogar=1 and p0=1 and edad>30 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='433101' and hogar=1 and p0=2 and edad>30 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='433403' and hogar=1 and p0=1 and edad>39 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='433407' and hogar=1 and p0=1 and edad>31 and eder2_3 is not null;

--etapa3 --28/02/2020-------------
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='434301' and hogar=1 and p0=1 and edad>8 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='434310' and hogar=1 and p0=1 and edad>4 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='434502' and hogar=1 and p0=1 and edad>21 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='434610' and hogar=1 and p0=1 and edad>21 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='434806' and hogar=1 and p0=2 and edad>33 and eder2_3 is not null;


update annios_personas a set eder2_3=null where operativo='eder2019' and enc='435503' and hogar=1 and p0=1 and edad>18 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='435505' and hogar=1 and p0=1 and edad>6 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='435506' and hogar=1 and p0=1 and edad>18 and eder2_3 is not null;

update annios_personas a set eder2_3=null where operativo='eder2019' and enc='436110' and hogar=1 and p0=1 and edad>28 and eder2_3 is not null;

update annios_personas a set eder2_3=null where operativo='eder2019' and enc='436704' and hogar=1 and p0=1 and edad>6 and eder2_3 is not null;



update annios_personas a set eder2_3=null where operativo='eder2019' and enc='771002' and hogar=1 and p0=1 and edad>3 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='771007' and hogar=1 and p0=1 and edad>24 and eder2_3 is not null;
----
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='435303' and hogar=1 and p0=1 and edad>23 and eder2_3 is not null;



update annios_personas a set eder2_3=null where operativo='eder2019' and enc='436109' and hogar=1 and p0=1 and edad>34 and eder2_3 is not null;



update annios_personas a set eder2_3=null where operativo='eder2019' and enc='436709' and hogar=1 and p0=2 and edad>29 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='436907' and hogar=1 and p0=2 and edad>24 and eder2_3 is not null;
update annios_personas a set eder2_3=null where operativo='eder2019' and enc='770605' and hogar=1 and p0=1 and edad>12 and eder2_3 is not null;

--fin----
 
set search_path=eder, comun, dbo;
insert into variables_opciones (operativo, tabla_datos, variable, opcion, nombre, orden)
select vv.operativo, vv.tabla_datos, vv.variable, o.casillero::integer, o.nombre, o.orden
    from casilleros o join casilleros v on o.padre=(case when v.tipoc='OM' then v.padre||'/'||v.casillero else v.casillero end) and v.var_name is not null and o.tipoc='O'
     join variables vv on vv.operativo=v.operativo and v.var_name= variable -- tabla_datos ??? es lo que quiero determinar
    order by vv.operativo, vv.tabla_datos, vv.variable, o.orden;
--INSERT 0 432 Query returned successfully in 399 msec. 

-- limpieza variables de tia gaurdadas en personasset search_path=eder;
select STRING_AGG (vARiable||'= NULL', ',' order by orden)  
 from variables
 where tabla_datos='personas' and orden>15;
select * --variable 
from variables
  where tabla_datos='personas'
  and orden>15 
-- and variable not similar to 'eder1[3456]%' and variable not similar to 'esp1[34]%'  
--  and variable not similar to 'esp_14_1%' and variable not in('observaciones','ti7')
  order by orden


select ti1,* --jsonb_object_keys(to_jsonb(p.*))
from personas p
where ti1 is distinct from 1 and (retro is not null or eder2_1 is not null or eder3_1 is not null or
          eder4_1 is not null or eder5_1 is not null or eder6_1 is not null or eder7_1 is not null or
          eder8_1 is not null or eder10_1 is not null or eder11_1 is not null)
	"eder2019"	"406302"	"1"	"2"	"Maria"	"2"	"1954-08-31"	"64"	"2"	"2"	"2"		"7"	"1"		"1"									"1"																																				"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"1"	"2"	"Martinez"				"1"	"1"	"6"	"2"	"3"	"1"	"2"	"2"	"2"	"2"	"2"	"2"	"2"	"2013"	"1"		"1"	"1"	"2"	"1"	"2"	"0"	"1"	"2"	"2"	"2"	"0"	"0"			"1"	"14"		"2"	"2"	"2"	"2"	"2"	"2"	
	"eder2019"	"417604"	"1"	"3"	"Guido"	"1"		"18"		"4"	"2"		"7"	"1"		"1"									"1"																			"San Juan"															"Se cargó por error información en este T1-A. No corresponde."																																																																											
	"eder2019"	"409307"	"1"	"2"	"Gabi"	"1"	"1970-08-19"	"48"	"1"	"2"	"2"		"12"	"2"	"2"																																																																											"2"	"Temperley"																																											
    
 update personas
 set /*ti7= NULL,ti1= NULL,ti2= NULL,ti3= NULL,ti4= NULL,ti6= NULL,espti6_4= NULL,eder1_1mes= NULL,
    eder1_1annio= NULL,retro= NULL,
    eder13_0= NULL,eder13_1= NULL,esp13_1_2= NULL,esp13_1_3= NULL, esp13_1_4= NULL,eder13_2= NULL,
    eder13_3= NULL,eder13_4= NULL,eder13_5= NULL,eder13_6= NULL,eder13_7= NULL,eder13_7h= NULL,
    eder13_8= NULL,eder13_9= NULL,eder13_10= NULL,eder14_0= NULL,eder14_1= NULL,esp14_1_2= NULL,
    esp_14_1_3= NULL,esp_14_1_4= NULL,eder14_2= NULL,eder14_3= NULL,eder14_4= NULL,eder14_5= NULL,
    eder14_6= NULL,eder14_7= NULL,eder14_7h= NULL,eder14_8= NULL,eder14_9= NULL,eder14_10= NULL,
    eder15_1= NULL,eder15_2= NULL,eder16= NULL,observaciones= NULL,ti5= NULL,*/
    f2_fin= NULL,f3_fin= NULL,f4_fin= NULL,f5_fin= NULL,f5_10_fin= NULL,f6_2a_fin= NULL,
    f6_2b_fin= NULL,f6_2c_fin= NULL,f6_2d_fin= NULL,f6_2e_fin= NULL,f6_3_fin= NULL,f7_3_fin= NULL,
    f7_4_fin= NULL,f7_5_fin= NULL,f7_6_fin= NULL,f7_7_fin= NULL,f8_padre_fin= NULL,f9_1_fin= NULL,
    f9_2_fin= NULL,f9_3_fin= NULL,f10_padre_fin= NULL,f11_fin= NULL,f12_1_fin= NULL,
    f12_1b_fin= NULL,f12_1c_fin= NULL,f12_1d_fin= NULL,f12_1e_fin= NULL,f12_1f_fin= NULL,
    f12_3_fin= NULL,eder2_1= NULL,eder2_1_2_esp= NULL,eder2_1_3_esp= NULL,eder2_1_4_esp= NULL,
    eder2_2= NULL,eder3_1= NULL,eder4_1= NULL,eder4_4= NULL,eder4_5= NULL,eder4_6= NULL,
    eder5_1= NULL,eder6_1= NULL,eder6_2a_dis= NULL,eder6_2b_dis= NULL,eder6_2c_dis= NULL,
    eder6_2d_dis= NULL,eder6_2e_dis= NULL,eder7_1= NULL,eder7_1a= NULL,eder7_2= NULL,eder7_2b= NULL,
    eder7_3_dis= NULL,eder7_4_dis= NULL,eder7_5_dis= NULL,eder7_6_dis= NULL,eder7_7_dis= NULL,
    eder8_1= NULL,f_cony= NULL,eder9_1_dis= NULL,eder9_2_dis= NULL,eder9_3_dis= NULL,eder10_1= NULL,
    eder10_1a= NULL,f_hijos= NULL,eder10_9= NULL,eder11_1= NULL,eder11_2= NULL,eder11_2a= NULL,
    eder12_1a_dis= NULL,eder12_1b_dis= NULL,eder12_1c_dis= NULL,eder12_1d_dis= NULL,
    eder12_1e_dis= NULL,eder12_1f_dis= NULL,eder12_3_dis= NULL
    where operativo='eder2019' and enc='406302' and hogar=1 and p0=2 and p1='Maria';

 update personas
 set ti7= NULL,retro= NULL,
    esp_14_1_3= NULL,
    observaciones= NULL
    where operativo='eder2019' and enc='417604' and hogar=1 and p0=3 and p1='Guido';

update personas
 set  eder2_1=null, eder2_1_2_esp= NULL
    where operativo='eder2019' and enc='409307' and hogar=1 and p0=2 and p1='Gabi';
    
select operativo, enc, hogar, p0, conyuge, cant_cony from conyuges join eder2019_personas_calculada using (operativo, enc, hogar, p0)
where conyuge>cant_cony;

with annios_edu as 
(select operativo, enc, hogar, p0, 
  count( case when eder4_2_comp=3 then 1 else null end) annios_primaria, 
  count( case when eder4_2_comp=4 then 1 else null end) annios_secundario, 
  count( case when eder4_2_comp=5 then 1 else null end) annios_terciario, 
  count( case when eder4_2_comp=6 then 1 else null end) annios_universitario,
  count( case when eder4_2_comp=7 then 1 else null end) annios_postgrado
from eder2019_annios_personas_calculada
group by 1,2,3,4
)
select * from annios_edu e --join annios_personas ap on e.operativo=ap.operativo and e.enc=ap.enc and e.hogar=ap.hogar and e.p0=ap.p0
where-- annios_secundario>0 and annios_primaria=0    -- 4 casos
   -- annios_terciario>0 and annios_secundario=0     -- 1 caso
   -- annios_universitario>0 and annios_secundario=0 -- 2 casos
  --  annios_postgrado>0 and (annios_universitario=0 and annios_terciario=0)   -- 1 caso ( tiene terciario!?)
  annios_postgrado>0 and annios_universitario=0
  -- annios_primaria<3 and (annios_secundario>0)      --4 casos = annios_sec>0 and annios_prim=0
order by 1,2,3,4;

with annios_edu_nivel as 
(select operativo, enc, hogar, p0, edad, eder4_2_comp, 
 first(edad)  OVER (PARTITION BY ac.operativo, ac.enc, ac.hogar, ac.p0, eder4_2_comp  ORDER BY ac.edad) inicio_edad_nivel,
 last_value(edad) OVER (PARTITION BY operativo, enc, hogar, p0,eder4_2_comp  ORDER BY edad ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) ult_edad_nivel
from eder2019_annios_personas_calculada ac
 where eder4_2_comp between 3 and 7
--group by 1,2,3,4,5
), annios_edu_min_max_edad as
(select  operativo, enc, hogar, p0, eder4_2_comp,inicio_edad_nivel,ult_edad_nivel 
 from annios_edu_nivel e
group by 1,2,3,4,5,6,7)
select * from annios_edu_min_max_edad
--where inicio_edad_nivel >ult_edad_nivel -- sin casos!!!
order by 1,2,3,4,5,6,7;

with annios_edu_nivel as 
(select operativo, enc, hogar, p0, edad, eder4_2_comp, 
 first(edad)  OVER (PARTITION BY ac.operativo, ac.enc, ac.hogar, ac.p0, eder4_2_comp  ORDER BY ac.edad) inicio_edad_nivel,
 last_value(edad) OVER (PARTITION BY operativo, enc, hogar, p0,eder4_2_comp  ORDER BY edad ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) ult_edad_nivel
from eder2019_annios_personas_calculada ac
 where eder4_2_comp between 3 and 7
--group by 1,2,3,4,5
), annios_edu_min_max_edad as
(select  operativo, enc, hogar, p0, eder4_2_comp,inicio_edad_nivel,ult_edad_nivel 
 from annios_edu_nivel e
group by 1,2,3,4,5,6,7
), aux as (
select *, LAG (ult_edad_nivel, 1) OVER (
      PARTITION BY operativo, enc, hogar, p0
      ORDER BY eder4_2_comp
   ) AS ult_edad_nivel_anterior
 ,LAG (eder4_2_comp, 1) OVER (
      PARTITION BY operativo, enc, hogar, p0
      ORDER BY eder4_2_comp
   ) AS nivel_anterior    
from annios_edu_min_max_edad
order by 1,2,3,4,5)
select * from aux
where inicio_edad_nivel <ult_edad_nivel_anterior and eder4_2_comp <>6 and nivel_anterior <>5
order by 1,2,3,4,5;
"eder2019"	"413203"	"1"	"1"	"7"	"25"	"26"	"53"	"6"
"eder2019"	"413708"	"1"	"1"	"7"	"29"	"30"	"39"	"6"
"eder2019"	"434702"	"1"	"1"	"7"	"38"	"53"	"45"	"6"

select * from eder2019_annios_personas_calculada
where enc='434702' and hogar=1 and p0=1
order by 1,2,3,4,5;

------
--conyuges
------

-- Para c/conyuge que no sea el 1ro verificar que los anteriores tengan evento de finalizacion 
  -- tomo el 1er inicio si hubo varios intervalos de convivencia de un conyuge
with 
ini as
(select ac.*,
   first(edad_c)  OVER (PARTITION BY ac.operativo, ac.enc, ac.hogar, ac.p0, ac.conyuge  ORDER BY ac.edad_c) inicio_edad
    from annios_conyuges ac
    where eder8_3 in (1,2,3,4)
    order by 1,2,3,4,5,7
),
inicio_orden as  
 (select operativo, enc, hogar, p0, conyuge, inicio_edad,
    last_value(conyuge) OVER (PARTITION BY operativo, enc, hogar, p0  ORDER BY inicio_edad ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) ult_conyuge,
     row_number() OVER (PARTITION BY operativo, enc, hogar, p0  ORDER BY inicio_edad) inicio_orden
    from ini
    group by operativo, enc, hogar, p0, conyuge, inicio_edad
    order by 1,2,3,4,5,6
),
final_orden as
(select ac.*, inicio_edad, ult_conyuge,inicio_orden 
   from annios_conyuges ac join inicio_orden io on  io.operativo=ac.operativo and io.enc=ac.enc and io.hogar=ac.hogar and io.p0=ac.p0 and io.conyuge=ac.conyuge
    where eder8_3 in (5,6,7,8)
)    
select * from ini ie join  inicio_orden io using (operativo, enc, hogar, p0, conyuge, inicio_edad)
    join eder2019_personas_calculada using (operativo, enc, hogar, p0)
    left join final_orden fo on ie.operativo=fo.operativo and ie.enc=fo.enc and ie.hogar=fo.hogar and ie.p0=fo.p0 
       and fo.inicio_orden < io.inicio_orden 
where io.inicio_orden>1 and cant_cony>1 and fo.conyuge is null --and io.conyuge <> io.ult_conyuge

--conyuges sin evento de finalizacion
with 
ini as
(select ac.*,
   first(edad_c)  OVER (PARTITION BY ac.operativo, ac.enc, ac.hogar, ac.p0, ac.conyuge  ORDER BY ac.edad_c) inicio_edad
    from annios_conyuges ac
    where eder8_3 in (1,2,3,4)
    order by 1,2,3,4,5,7
),
inicio_orden as  
 (select operativo, enc, hogar, p0, conyuge, inicio_edad,
    last_value(conyuge) OVER (PARTITION BY operativo, enc, hogar, p0  ORDER BY inicio_edad ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) ult_conyuge,
     row_number() OVER (PARTITION BY operativo, enc, hogar, p0  ORDER BY inicio_edad) inicio_orden
    from ini
    group by operativo, enc, hogar, p0, conyuge, inicio_edad
    order by 1,2,3,4,5,6
),
final_orden as
(select ac.*, inicio_edad, ult_conyuge,inicio_orden 
   from annios_conyuges ac join inicio_orden io on  io.operativo=ac.operativo and io.enc=ac.enc and io.hogar=ac.hogar and io.p0=ac.p0 and io.conyuge=ac.conyuge
    where eder8_3 in (5,6,7,8)
)    
select * from ini ie join inicio_orden io using (operativo, enc, hogar, p0, conyuge, inicio_edad)
    join eder2019_personas_calculada using (operativo, enc, hogar, p0)
    left join final_orden fo on ie.operativo=fo.operativo and ie.enc=fo.enc and ie.hogar=fo.hogar and ie.p0=fo.p0
      and io.conyuge = fo.conyuge and fo.annio_c >= io.inicio_edad
where cant_cony>1 and ie.conyuge is distinct from io.ult_conyuge and fo.conyuge is null



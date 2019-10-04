set search_path=eder;

/*
select ap.eder2_3, apc.eder2_3_completa
from annios_personas ap JOIN eder2019_annios_personas_calculada apc using(operativo, enc, hogar, p0,edad)
order by operativo, enc, hogar, p0,edad
*/

--update eder2019_annios_personas_calculada set eder2_3_completa = null

/*
alter table eder.eder2019_annios_personas_calculada 
add column eder3_2c bigint ,
add column eder3_3c bigint ,
add column eder3_4c bigint ,
add column eder3_5c bigint ,
add column eder3_6c bigint ,
add column eder3_7c bigint ,
add column eder4_2c bigint ,
add column eder4_3c bigint ,
add column eder5_2c bigint ,
add column eder5_3c bigint ,
add column eder5_3hc bigint ,
add column eder5_4c bigint ,
add column eder5_5c bigint ,
add column eder5_6c bigint ,
add column eder5_7c bigint ,
add column eder5_8c bigint ,
add column eder5_9c bigint ,
add column eder5_10c bigint ,
add column eder6_2ac bigint ,
add column eder6_2bc bigint ,
add column eder6_2cc bigint ,
add column eder6_2dc bigint ;
*/

UPDATE eder2019_annios_personas_calculada apc
  SET 
    eder2_3_completa = apcvw.eder2_3c,
    eder3_2c = apcvw.eder3_2c,
    eder3_3c = apcvw.eder3_3c,
    eder3_4c = apcvw.eder3_4c,
    eder3_5c = apcvw.eder3_5c,
    eder3_6c = apcvw.eder3_6c,
    eder3_7c = apcvw.eder3_7c,
    eder4_2c = apcvw.eder4_2c,
    eder4_3c = apcvw.eder4_3c,
    eder5_2c = apcvw.eder5_2c,	
    eder5_6c = apcvw.eder5_6c,
    eder5_7c = apcvw.eder5_7c,
    eder5_8c = apcvw.eder5_8c,
    eder5_9c = apcvw.eder5_9c,
    eder5_10c = apcvw.eder5_10c,
    eder6_2ac = apcvw.eder6_2ac,
    eder6_2bc = apcvw.eder6_2bc,
    eder6_2cc = apcvw.eder6_2cc,
    eder6_2dc = apcvw.eder6_2dc
  FROM annios_personas_completo_vw apcvw
  WHERE apc.operativo = apcvw.operativo AND apc.enc = apcvw.enc AND apc.hogar = apcvw.hogar AND apc.p0 = apcvw.p0 AND apc.edad = apcvw.edad

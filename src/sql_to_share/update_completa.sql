set search_path=eder;
--select eder2_3_completa from eder2019_annios_personas_calculada;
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

-- select *
-- FROM annios_personas apc LEFT JOIN (SELECT operativo, enc, hogar, p0, annio, edad,
-- 		  last_agg(eder2_3)   OVER (PARTITION BY operativo, enc, hogar, p0 order by edad) eder2_3c
-- 		from annios_personas) apcvw USING (operativo, enc, hogar, p0, annio, edad)
--   WHERE apc.operativo = apcvw.operativo AND apc.enc = apcvw.enc AND apc.hogar = apcvw.hogar AND apc.p0 = apcvw.p0 AND apc.edad = apcvw.edad

WITH apcvw as (
      SELECT operativo, enc, hogar, p0, annio, edad, last_agg(eder2_3)   OVER (PARTITION BY operativo, enc, hogar, p0 order by edad) eder2_3c
	  FROM annios_personas
)

UPDATE eder2019_annios_personas_calculada apc
  SET 
  	--eder2_3_completa = null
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
   FROM (SELECT operativo, enc, hogar, p0, annio, edad,
 		  last_agg(eder2_3)   OVER (PARTITION BY operativo, enc, hogar, p0 order by edad) eder2_3c,
		 last_agg(eder3_2)   OVER (PARTITION BY operativo, enc, hogar, p0 order by edad) eder3_2c,
last_agg(eder3_3)   OVER (PARTITION BY operativo, enc, hogar, p0 order by edad) eder3_3c,
last_agg(eder3_4)   OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder3_4c,
last_agg(eder3_5)   OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder3_5c,
last_agg(eder3_6)   OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder3_6c,
last_agg(eder3_7)   OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder3_7c,
last_agg(eder4_2)   OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder4_2c,
last_agg(eder4_3)   OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder4_3c,
last_agg(eder5_2)   OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_2c,
last_agg(eder5_3)   OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_3c,
last_agg(eder5_3h)  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_3hc,
last_agg(eder5_4 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_4c,
last_agg(eder5_5 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_5c,
last_agg(eder5_6 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_6c,
last_agg(eder5_7 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_7c,
last_agg(eder5_8 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_8c,
last_agg(eder5_9 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_9c,
last_agg(eder5_10)  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_10c,
last_agg(eder6_2a)  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_2ac,
last_agg(eder6_2b)  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_2bc,
last_agg(eder6_2c)  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_2cc,
last_agg(eder6_2d)  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_2dc,
last_agg(eder6_2e)  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_2ec,
last_agg(eder6_3 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_3c,
last_agg(eder7_3 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder7_3c,
last_agg(eder7_4 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder7_4c,
last_agg(eder7_5 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder7_5c,
last_agg(eder7_6 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder7_6c,
last_agg(eder7_7 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder7_7c,
last_agg(eder9_1 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder9_1c,
last_agg(eder9_2 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder9_2c,
last_agg(eder9_3 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder9_3c,
last_agg(eder11_3 ) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder11_3c,
last_agg(eder12_1a) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1ac,
last_agg(eder12_1b) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1bc,
last_agg(eder12_1c) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1cc,
last_agg(eder12_1d) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1dc,
last_agg(eder12_1e) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1ec,
last_agg(eder12_1f) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1fc,
last_agg(eder12_4 ) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_4c
 		from annios_personas) apcvw  
  WHERE apc.operativo = apcvw.operativo AND apc.enc = apcvw.enc AND apc.hogar = apcvw.hogar AND apc.p0 = apcvw.p0 AND apc.edad = apcvw.edad;


    /*eder2_3_completa = apcvw.eder2_3c,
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
*/


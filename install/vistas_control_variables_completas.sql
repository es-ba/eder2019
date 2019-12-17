set search_path=eder, dbo, comun;

-- DROP VIEW eder.annios_personas_completo_vw;
  WITH annios_pers_aux as (
      SELECT operativo, enc, hogar, p0, annio, edad,
          eder2_3       , last_agg(eder2_3)   OVER (PARTITION BY operativo, enc, hogar, p0 order by edad) eder2_3c,
          eder2_3_2_esp,
          eder2_3_3_esp ,
          eder2_3_4_esp ,
          eder3_2       , last_agg(eder3_2)   OVER (PARTITION BY operativo, enc, hogar, p0 order by edad) eder3_2c,
          eder3_3       , last_agg(eder3_3)   OVER (PARTITION BY operativo, enc, hogar, p0 order by edad) eder3_3c,
          eder3_4       , last_agg(eder3_4)   OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder3_4c,
          eder3_5       , last_agg(eder3_5)   OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder3_5c,
          eder3_6       , last_agg(eder3_6)   OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder3_6c,
          eder3_7       , last_agg(eder3_7)   OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder3_7c,
          eder4_2       , last_agg(eder4_2)   OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder4_2c,
          eder4_3       , last_agg(eder4_3)   OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder4_3c,
          eder5_2       , last_agg(eder5_2)   OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_2c,
          eder5_3       , last_agg(eder5_3)   OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_3c,
          eder5_3h      , last_agg(eder5_3h)  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_3hc,
          eder5_4       , last_agg(eder5_4 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_4c,
          eder5_5       , last_agg(eder5_5 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_5c,
          eder5_6       , last_agg(eder5_6 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_6c,
          eder5_7       , last_agg(eder5_7 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_7c,
          eder5_8       , last_agg(eder5_8 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_8c,
          eder5_9       , last_agg(eder5_9 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_9c,
          eder5_10      , last_agg(eder5_10)  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder5_10c,
          eder6_2a      , last_agg(eder6_2a)  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_2ac,
          eder6_2b      , last_agg(eder6_2b)  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_2bc,
          eder6_2c      , last_agg(eder6_2c)  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_2cc,
          eder6_2d      , last_agg(eder6_2d)  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_2dc,
          eder6_2e      , last_agg(eder6_2e)  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_2ec,
          eder6_3       , last_agg(eder6_3 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder6_3c,
          eder7_3       , last_agg(eder7_3 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder7_3c,
          eder7_4       , last_agg(eder7_4 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder7_4c,
          eder7_5       , last_agg(eder7_5 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder7_5c,
          eder7_6       , last_agg(eder7_6 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder7_6c,
          eder7_7       , last_agg(eder7_7 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder7_7c,
          eder9_1       , last_agg(eder9_1 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder9_1c,
          eder9_2       , last_agg(eder9_2 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder9_2c,
          eder9_3       , last_agg(eder9_3 )  OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder9_3c,
          eder11_3      , last_agg(eder11_3 ) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder11_3c,
          eder12_1a     , last_agg(eder12_1a) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1ac,
          eder12_1b     , last_agg(eder12_1b) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1bc,
          eder12_1c     , last_agg(eder12_1c) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1cc,
          eder12_1d     , last_agg(eder12_1d) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1dc,
          eder12_1e     , last_agg(eder12_1e) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1ec,
          eder12_1f     , last_agg(eder12_1f) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_1fc,
          eder12_4      , last_agg(eder12_4 ) OVER (PARTITION BY operativo, enc, hogar, p0 ORDER BY edad) eder12_4c
        FROM  eder.annios_personas     --where ti1=1
  )
  SELECT 
      operativo, enc, hogar, p0, annio, edad,
      eder2_3, eder2_3c,
      --las siguientes variables dependen de eder2_3c
        eder2_3_2_esp , last_agg(eder2_3_2_esp) OVER (PARTITION BY operativo, enc, hogar, p0, eder2_3c order by edad) eder2_3_2_espc,
        eder2_3_3_esp , last_agg(eder2_3_3_esp) OVER (PARTITION BY operativo, enc, hogar, p0, eder2_3c order by edad) eder2_3_3_espc,
        eder2_3_4_esp , last_agg(eder2_3_4_esp) OVER (PARTITION BY operativo, enc, hogar, p0, eder2_3c order by edad) eder2_3_4_espc,
      eder3_2       , eder3_2c    ,
      eder3_3       , eder3_3c    ,
      eder3_4       , eder3_4c    ,
      eder3_5       , eder3_5c    ,
      eder3_6       , eder3_6c    ,
      eder3_7       , eder3_7c    ,
      eder4_2       , eder4_2c    ,
      eder4_3       , eder4_3c    ,
      eder5_2       , eder5_2c    ,
      eder5_3       , eder5_3c    ,
      eder5_3h      , eder5_3hc   ,
      eder5_4       , eder5_4c    ,
      eder5_5       , eder5_5c    ,
      eder5_6       , eder5_6c    ,
      eder5_7       , eder5_7c    ,
      eder5_8       , eder5_8c    ,
      eder5_9       , eder5_9c    ,
      eder5_10      , eder5_10c   ,
      eder6_2a      , eder6_2ac   ,
      eder6_2b      , eder6_2bc   ,
      eder6_2c      , eder6_2cc   ,
      eder6_2d      , eder6_2dc   ,
      eder6_2e      , eder6_2ec   ,
      eder6_3       , eder6_3c    ,
      eder7_3       , eder7_3c    ,
      eder7_4       , eder7_4c    ,
      eder7_5       , eder7_5c    ,
      eder7_6       , eder7_6c    ,
      eder7_7       , eder7_7c    ,
      eder9_1       , eder9_1c    ,
      eder9_2       , eder9_2c    ,
      eder9_3       , eder9_3c    ,
      eder11_3      , eder11_3c   ,
      eder12_1a     , eder12_1ac  ,
      eder12_1b     , eder12_1bc  ,
      eder12_1c     , eder12_1cc  ,
      eder12_1d     , eder12_1dc  ,
      eder12_1e     , eder12_1ec  ,
      eder12_1f     , eder12_1fc  ,
      eder12_4      , eder12_4c
    FROM annios_pers_aux
  ORDER BY operativo, enc, hogar, p0, edad;
ALTER TABLE annios_personas_completo_vw
  OWNER TO eder2019_owner;

GRANT SELECT ON TABLE annios_personas_completo_vw TO eder2019_admin;

-- DROP VIEW eder.annios_conyuges_completo_vw;
CREATE OR REPLACE VIEW eder.annios_conyuges_completo_vw AS 
SELECT operativo, enc, hogar, p0, conyuge, annio_c, edad_c, 
    eder8_3, last_agg(eder8_3 )     OVER (PARTITION BY operativo, enc, hogar, p0,conyuge ORDER BY edad_c) eder8_3c,
    eder8_6, last_agg(eder8_6 )     OVER (PARTITION BY operativo, enc, hogar, p0,conyuge ORDER BY edad_c) eder8_6c
  FROM eder.annios_conyuges
  order by operativo, enc, hogar, p0, conyuge, edad_c;
ALTER TABLE annios_conyuges_completo_vw
  OWNER TO eder2019_owner;  
GRANT SELECT ON TABLE annios_conyuges_completo_vw TO eder2019_admin;

-- DROP VIEW eder.annios_hijos_completo_vw;
CREATE OR REPLACE VIEW eder.annios_hijos_completo_vw AS 
SELECT operativo, enc, hogar, p0, hijo, annio_h, edad_h,
    eder10_7, last_agg(eder10_7)     OVER (PARTITION BY operativo, enc, hogar, p0,hijo ORDER BY edad_h) eder10_7c,
    FROM eder.annios_hijos
    order by operativo, enc, hogar, p0, hijo, edad_h;
  ALTER TABLE annios_hijos_completo_vw
  OWNER TO eder2019_owner;
GRANT SELECT ON TABLE annios_hijos_completo_vw TO eder2019_admin;


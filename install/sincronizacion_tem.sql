set role to eder2019_owner;

set search_path = eder;

DROP FUNCTION IF EXISTS sincronizacion_tem(text, text);

CREATE OR REPLACE FUNCTION eder.sincronizacion_tem(
    IN p_operativo text,
    IN p_enc text,
    OUT p_rea          bigint,
    OUT p_norea        text,
    OUT p_cant_hogares bigint,
    OUT p_rea_p        bigint,
    OUT p_norea_p      text,
    OUT p_cant_p       bigint,
    OUT p_sexo_sel     text,
    OUT p_cohorte_sel  text
  )
  RETURNS record 
  LANGUAGE plpgsql
AS
$BODY$
DECLARE
BEGIN
    p_rea:=null;
    p_norea:=null;
    p_cant_hogares:=null;
    p_cant_p:=null;
	
    SELECT CASE WHEN COUNT(DISTINCT entrea)> 1 THEN 3 ELSE MAX(entrea) END,
	    string_agg(CASE 
          WHEN entrea=1 THEN '0' 
          ELSE COALESCE(razon::text,'')||'.'||COALESCE(razon_1::text,razon_2::text,razon_3::text,razon_4::text,razon_5::text,razon_6::text,razon_7::text,razon_8::text,razon_9::text,'') 
          END
          ,' '
        ), 
        COUNT(*)
	  INTO p_rea, p_norea, p_cant_hogares
      FROM hogares
      WHERE operativo = p_operativo AND enc = p_enc
      GROUP BY operativo, p_enc;
    SELECT CASE WHEN COUNT(DISTINCT ti1)> 1 THEN 3 ELSE MAX(ti1) END,
	    string_agg(CASE 
          WHEN ti1=1 THEN '0' 
          ELSE nullif(COALESCE(ti6::text,'')||COALESCE(':'||espti6_4,''),'')
          END
          ,' '
        ), 
        COUNT(*)
	  INTO p_rea_p, p_norea_p, p_cant_p
      FROM personas
      WHERE operativo = p_operativo AND enc = p_enc
      GROUP BY operativo, p_enc;
    SELECT string_agg(case p2 when 1 then 'V' when 2 then 'M' else null end, ' '),
           string_agg(case 
               when extract('year' from p3a) between 1948 and 1952 then 'mayores'
               when extract('year' from p3a) between 1968 and 1972 then 'adultos'
               when extract('year' from p3a) between 1978 and 1982 then 'jovenes'
               else null
               end, ' '
           )
	  INTO p_sexo_sel, p_cohorte_sel
      FROM hogares h inner join personas p on h.operativo=p.operativo and h.enc=p.enc and h.hogar=p.hogar and h.m_selec=p.p0
      WHERE h.operativo = p_operativo AND h.enc = p_enc
      GROUP BY h.operativo, h.enc;
END;
$BODY$;

--Ejemplos de uso
--select sincronizacion_tem('eder2019', '400101');
--select sincronizacion_tem('eder2019', '400102');
--select sincronizacion_tem('eder2019', '400102');
--select sincronizacion_tem('eder2019', '400103');
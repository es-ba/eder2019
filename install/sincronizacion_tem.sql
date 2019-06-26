set role to eder2019_owner;

set search_path = eder;

DROP FUNCTION IF EXISTS sincronizacion_tem(text, text);

CREATE OR REPLACE FUNCTION sincronizacion_tem(p_operativo text,p_enc text) RETURNS text
  LANGUAGE plpgsql
AS
$BODY$
DECLARE
  v_rea          bigint;
  v_norea        text;
  v_cant_hogares bigint;
  v_rea_p        bigint;
  v_norea_p      text;
  v_cant_p       bigint;
  v_sexo_sel     text;
  v_cohorte_sel  text;
BEGIN
    SELECT CASE WHEN COUNT(DISTINCT entrea)> 1 THEN 3 ELSE MAX(entrea) END,
	    string_agg(CASE 
          WHEN entrea=1 THEN '0' 
          ELSE COALESCE(razon::text,'')||'.'||COALESCE(razon_1::text,razon_2::text,razon_3::text,razon_4::text,razon_5::text,razon_6::text,razon_7::text,razon_8::text,razon_9::text,'') 
          END
          ,' '
        ), 
        COUNT(*)
	  INTO v_rea, v_norea, v_cant_hogares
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
	  INTO v_rea_p, v_norea_p, v_cant_p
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
	  INTO v_sexo_sel, v_cohorte_sel
      FROM hogares h inner join personas p on h.operativo=p.operativo and h.enc=p.enc and h.hogar=p.hogar and h.m_selec=p.p0
      WHERE h.operativo = p_operativo AND h.enc = p_enc
      GROUP BY h.operativo, h.enc;
    update tem 
        set 
            rea          = v_rea          ,
            norea        = v_norea        ,
            cant_hogares = v_cant_hogares ,
            rea_p        = v_rea_p        ,
            norea_p      = v_norea_p      ,
            cant_p       = v_cant_p       ,
            sexo_sel     = v_sexo_sel     ,
            cohorte_sel  = v_cohorte_sel
        where operativo = p_operativo and enc = p_enc;
    return 'ok';
END;
$BODY$;

create or replace function sincronizacion_tem_trg() returns trigger
  language plpgsql
AS
$BODY$
declare
  v_dummy text;
begin
  raise notice 'aca tg_op %',tg_op;
  if tg_op = 'DELETE' then
    perform sincronizacion_tem(old.operativo, old.enc);
    return old;
  end if;    
  if tg_op = 'UPDATE' and (new.operativo <> old.operativo or new.enc <> old.enc) then
    perform sincronizacion_tem(old.operativo, old.enc);
  end if;    
  if tg_op = 'INSERT' or tg_op = 'UPDATE' then
    perform sincronizacion_tem(new.operativo, new.enc);
    return new;
  end if;    
end;
$BODY$;

-- /*
CREATE TRIGGER sincronizacion_tem_trg
  AFTER INSERT OR DELETE OR UPDATE OF entrea,razon,razon_1,razon_2,razon_3,razon_4,razon_5,razon_6,razon_7,razon_8,razon_9 
  ON hogares
  FOR EACH ROW
  EXECUTE PROCEDURE sincronizacion_tem_trg();

CREATE TRIGGER sincronizacion_tem_trg
  AFTER INSERT OR DELETE OR UPDATE OF ti1, ti6, espti6_4, p2, p3a
  ON personas
  FOR EACH ROW
  EXECUTE PROCEDURE sincronizacion_tem_trg();
-- */


--Ejemplos de uso
--select sincronizacion_tem('eder2019', '400101');
--select sincronizacion_tem('eder2019', '400102');
--select sincronizacion_tem('eder2019', '400102');
--select sincronizacion_tem('eder2019', '400103');
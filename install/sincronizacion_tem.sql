set search_path = eder;
set role to eder_owner;

CREATE OR REPLACE FUNCTION sincronizacion_tem(
    IN p_operativo text,
    IN p_id_caso text,
    IN p_hogar bigint,
    INOUT p_rea bigint,
    INOUT p_norea text,
    INOUT p_cant_hogares bigint,
    INOUT p_cant_personas bigint
	)
  RETURNS record AS
$BODY$
DECLARE
BEGIN
    p_rea:=null;
    p_norea:=null;
	p_cant_hogares:=null;
	p_cant_personas:=null;
	
    SELECT CASE WHEN COUNT(DISTINCT entrea)> 1 THEN 3 ELSE MAX(entrea) END,
	   string_agg(razon::text||'.'||COALESCE(razon_1::text,razon_2::text,razon_3::text,razon_4::text,razon_5::text,razon_6::text,razon_7::text,razon_8::text,razon_9::text,''),' '), 
       COUNT(*)
	   INTO p_rea, p_norea, p_cant_hogares
    FROM hogares
    WHERE operativo = p_operativo AND id_caso = p_id_caso
    GROUP BY operativo, id_caso;
	
	SELECT COUNT(*) INTO p_cant_personas
    FROM personas
    WHERE operativo = p_operativo AND id_caso = p_id_caso
    GROUP BY operativo, id_caso;
END;
$BODY$
  LANGUAGE plpgsql;

set search_path = eder;
set role to eder2019_owner;

-- take a table name and:
-- 1. inserts a row in variables for each table column
create or replace function sql2complete_varcal(p_tabla text, p_operativo text) returns text
  language plpgsql
as
$body$
declare
  
begin
  INSERT INTO variables 
          (operativo, tabla_datos,               variable,      tipovar, clase,      es_pk, orden, cerrada, activa, expresion, tabla_agregada, funcion_agregacion)
    SELECT operativo, tabla_datos||'_calculada', variable||'_comp', tipovar, 'calculada', null, orden, cerrada, activa, true,      tabla_datos   ,'completa'
      FROM variables 
      WHERE tabla_datos = p_tabla AND operativo = p_operativo AND es_pk is null;
  return 'ok';
end;
$body$;

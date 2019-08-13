
-----
----- SE CREA LA FUNCION PARA LLAMAR ANTES DE CADA CONSISTIR
-----
CREATE OR REPLACE FUNCTION generate_fun_varcal_provisorio() RETURNS TEXT
  language plpgsql
AS
$GENERATOR$
declare
  v_sql text:=$THE_FUN$
CREATE OR REPLACE FUNCTION varcal_provisorio_por_encuesta("p_operativo" text, "p_id_caso" text) RETURNS TEXT
  LANGUAGE PLPGSQL
AS
$BODY$
BEGIN
  --Los inserts siguientes tienen que ir acá porque esta funcion es la que se va a correr 
  -- cuando se ingrese/guarde una encuesta nueva (varcal_provisorio_por_encuesta), ya que cuando se guarda 
  -- una nueva encuesta se consiste, y el consistir llama a esta función, pero como la encuesta es nueva
  -- los registros de la tabla "encuesta_calculada" no existen, entonces se deben insertar

  -- TODO: el delete es para poder usar esta misma funcion cuando la encuesta no es nueva, mejorar poniendole
  -- a los inserts una condición, por ej ON CONFLICT DO NOTHING/UPDATE , para sacar los delete

  -- en varcal_provisorio_total comentamos inserts y deletes porque se asume que están todas las encuestas
  -- reflejadas en la tabla calculada, porque al presionar "devolver" en una encuesta la misma se consiste y se
  -- agrega en calculadas si no existe (ver comentario de mas arriba)
  -- Pero ojo, en Eder aveces se borran encuestas viejas y siempre llegan nuevas por lo que habría que dejar estos delete e inserts

  RETURN 'OK';
END;
$BODY$;
$THE_FUN$;
begin 
  execute v_sql;
  execute replace(replace(replace(replace(replace(
     v_sql,
     $$varcal_provisorio_por_encuesta("p_operativo" text, "p_id_caso" text) RETURNS TEXT$$, $$varcal_provisorio_total("p_operativo" text) RETURNS TEXT$$),
     $$tem.id_caso=p_id_caso$$, $$TRUE$$),
     $$id_caso=p_id_caso$$, $$TRUE$$),
     $$DELETE FROM$$, $$--DELETE FROM$$),
     $$INSERT INTO$$, $$--INSERT INTO$$);
  return '2GENERATED';
end;
$GENERATOR$;

SELECT generate_fun_varcal_provisorio();
-----
-----
set role eder2019_owner;
--set role eder_owner;
set search_path=eder;
CREATE OR REPLACE FUNCTION control_asignacion_tem_trg()
  RETURNS trigger AS
$BODY$
begin
  if new.dispositivo='cargada' then 
    raise exception  'No es posible asignar una encuesta ya cargada, encuesta: %', new.enc;
    return null;
  else
    return new;  
  end if;
end;
$BODY$
  LANGUAGE plpgsql VOLATILE;
ALTER FUNCTION control_asignacion_tem_trg()
  OWNER TO eder2019_owner;

--DROP TRIGGER control_asignacion_tem_trg ON tem;
CREATE TRIGGER control_asignacion_tem_trg
  BEFORE UPDATE OF carga_persona, carga_fecha, carga_rol 
  ON tem
  FOR EACH ROW
  EXECUTE PROCEDURE control_asignacion_tem_trg();    
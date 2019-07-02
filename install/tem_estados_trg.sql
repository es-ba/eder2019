set role to eder2019_owner;

set search_path = eder;


CREATE OR REPLACE FUNCTION tem_estados_trg() RETURNS trigger
  LANGUAGE plpgsql
AS
$BODY$
begin
  if new.estado is not null then
    insert into tem_estados (operativo, estado, enc, cuando, carga_fecha, carga_persona, carga_rol)
      values (new.operativo, new.estado, new.enc, current_timestamp, new.carga_fecha, new.carga_persona, new.carga_rol);
  end if;
  return new;
end;
$BODY$;

-- /*
CREATE TRIGGER tem_estados_trg
  AFTER INSERT OR UPDATE OF estado
  ON tem
  FOR EACH ROW
  EXECUTE PROCEDURE tem_estados_trg();

-- */


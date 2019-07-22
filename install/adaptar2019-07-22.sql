set search_path = eder;
set role to eder2019_owner;

-- nuevo campos
alter table tem 
    add column cod_enc  bigint,
    add column cod_recu bigint,
    add column cod_sup  bigint,
    add column result_sup text, 
    add column obs_sup  text, 
    add column obs_coor text;
    
--constraint
alter table "tem" add constraint "result_sup<>''" check ("result_sup"<>'');
alter table "tem" add constraint "obs_sup<>''" check ("obs_sup"<>'');
alter table "tem" add constraint "obs_coor<>''" check ("obs_coor"<>'');
--fks
alter table "tem" add constraint "tem per_enc REL" foreign key ("cod_enc") references "personal" ("persona")  on update cascade;
alter table "tem" add constraint "tem per_recu REL" foreign key ("cod_recu") references "personal" ("persona")  on update cascade;
alter table "tem" add constraint "tem per_sup REL" foreign key ("cod_sup") references "personal" ("persona")  on update cascade;
--idx
create index "cod_enc 4 tem IDX" ON "tem" ("cod_enc");
create index "cod_recu 4 tem IDX" ON "tem" ("cod_recu");
create index "cod_sup 4 tem IDX" ON "tem" ("cod_sup");

CREATE OR REPLACE FUNCTION eder.tem_cod_per_trg()
  RETURNS trigger AS
$BODY$
begin
  if new.carga_rol is not null and new.carga_persona is not null then
    case new.carga_rol
      when 'encuestador' then new.cod_enc=new.carga_persona;
      when 'supervisor'  then new.cod_sup=new.carga_persona;
      when 'recuperador' then new.cod_recu=new.carga_persona;
    end case; 
  end if;
  return new;
end;
$BODY$
  LANGUAGE plpgsql ;

CREATE TRIGGER tem_cod_per_trg before UPDATE OF carga_rol, carga_persona  ON eder.tem FOR EACH ROW  EXECUTE PROCEDURE eder.tem_cod_per_trg();

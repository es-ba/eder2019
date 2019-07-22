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
alter table "tem" add constraint "tem tem per_enc REL" foreign key ("cod_enc") references "personal" ("persona")  on update cascade;
alter table "tem" add constraint "tem tem per_recu REL" foreign key ("cod_recu") references "personal" ("persona")  on update cascade;
alter table "tem" add constraint "tem tem per_sup REL" foreign key ("cod_sup") references "personal" ("persona")  on update cascade;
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
      when 'encuestador' then new.cod_enc=carga_persona;
      when 'supervisor'  then new.cod_sup=carga_persona;
      when 'recuperador' then new.cod_recu=carga_persona;
    end case; 
  end if;
  return new;
end;
$BODY$
  LANGUAGE plpgsql ;

CREATE TRIGGER tem_cod_per_trg before UPDATE OF carga_rol, carga_persona  ON eder.tem FOR EACH ROW  EXECUTE PROCEDURE eder.tem_cod_per_trg();

-- para seteo previo de encuestador y recuperador
/*
with aux as (
select estado, enc, carga_rol, cuando, carga_persona,last_value(carga_persona) over (partition by  enc, carga_rol order by enc,carga_rol,cuando ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)  last_per
  from tem_estados --join tipo_estado
  where carga_fecha is not null
  order by enc, cuando desc , carga_rol
)  
select enc, jsonb_object_agg(carga_rol,last_per)  from  aux
group by enc;

with aux as (
select estado, enc, carga_rol, cuando, carga_persona,last_value(carga_persona) over (partition by  enc, carga_rol order by enc,carga_rol,cuando ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)  last_per
  from tem_estados --join tipo_estado
  where carga_fecha is not null
  order by enc, cuando desc , carga_rol
), aux2 as(  
select enc, jsonb_object_agg(carga_rol,last_per) rol_per
  from  aux
--where enc in('401401', '404001')
  group by enc
)
select enc, CASE when rol_per?'encuestador' then rol_per->>'encuestador'else null end  cod_enc
    , CASE when rol_per?'recuperador' then rol_per->>'recuperador' else null end  cod_recu
from aux2;
*/
with aux as (
select estado, enc, carga_rol, cuando, carga_persona,last_value(carga_persona) over (partition by  enc, carga_rol order by enc,carga_rol,cuando ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)  last_per
  from tem_estados --join tipo_estado
  where carga_fecha is not null
  order by enc, cuando desc , carga_rol
), aux2 as(  
select enc, jsonb_object_agg(carga_rol,last_per) rol_per
  from  aux
  group by enc
)
update tem t
  set cod_enc=(rol_per->>'encuestador')::bigint
  from aux2 a
  where a.enc= t.enc and a.rol_per?'encuestador' is true;

with aux as (
select estado, enc, carga_rol, cuando, carga_persona,last_value(carga_persona) over (partition by  enc, carga_rol order by enc,carga_rol,cuando ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)  last_per
  from tem_estados --join tipo_estado
  where carga_fecha is not null
  order by enc, cuando desc , carga_rol
), aux2 as(  
select enc, jsonb_object_agg(carga_rol,last_per) rol_per
  from  aux
  group by enc
)
update tem t
  set cod_recu=(rol_per->>'recuperador')::bigint
  from aux2 a
  where a.enc= t.enc and a.rol_per?'recuperador' is true; 

-- para seteo cod_sup
 -- buscar en changes los cambios en carga_rol y carga_persona, para carga_rolsupervisor
  

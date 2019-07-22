set search_path = eder;
set role to eder2019_owner;

alter table tem 
    add column cod_enc  bigint,
    add column cod_recu bigint,
    add column cod_sup  bigint,
    add constraint "tem per_enc REL"  foreign key ("cod_enc") references "personal" ("persona")  on update cascade,
    add constraint "tem per_recu REL" foreign key ("cod_recu") references "personal" ("persona") on update cascade,
    add constraint "tem per_sup REL"  foreign key ("cod_sup") references "personal" ("persona")  on update cascade;

CREATE TRIGGER tem_cod_per_trg
  before UPDATE OF carga_rol, carga_persona
  ON eder.tem
  FOR EACH ROW
  EXECUTE PROCEDURE eder.tem_cod_per_trg();
  
  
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
  

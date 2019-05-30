set search_path = uniciv; 

create or replace function desintegrarpk_trg() returns trigger
  language plpgsql as
$body$
begin
  new.id_caso := new.pk_integrada->>'id_caso';
  new.hogar := new.pk_integrada->>'hogar';
  new.p0 := new.pk_integrada->>'p0';
  new.conyuge := new.pk_integrada->>'conyuge';
  new.hijo := new.pk_integrada->>'hijo';
  new.visita := new.pk_integrada->>'visita';
  new.visita_p := new.pk_integrada->>'visita_p';
  new.edad := new.pk_integrada->>'edad';
  new.edad_c := new.pk_integrada->>'edad_c';
  new.edad_h := new.pk_integrada->>'edad_h';
  return new;
end;
$body$;

create trigger desintegrarpk_trg
  before insert or update 
  of pk_integrada
  on inconsistencias
  for each row
  execute procedure desintegrarpk_trg();

/* TESTEOS:
delete from inconsistencias;
insert into inconsistencias (operativo,pk_integrada,consistencia) values ('uniciv','{"id_caso":"102","p0":1}'::jsonb,'cant_per_u8_a');
select * from inconsistencias;
update inconsistencias set pk_integrada = '{"id_caso":"103","p0":2}'::jsonb 
  where operativo = 'uniciv' and consistencia = 'cant_per_u8_a' and pk_integrada = '{"id_caso":"102","p0":1}'::jsonb;
select * from inconsistencias;
*/  
  
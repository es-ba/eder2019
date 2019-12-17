set search_path = eder;
set role to eder2019_owner;

alter table inconsistencias rename id_caso to enc;

--------------

create or replace function desintegrarpk_trg() returns trigger
  language plpgsql as
$body$
begin
  new.enc := new.pk_integrada->>'enc';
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
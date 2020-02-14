set search_path = eder;
set role to eder2019_owner;

alter table "annios_personas" add constraint "annio debe ser unico" unique ("operativo", "enc", "hogar", "p0", "annio");
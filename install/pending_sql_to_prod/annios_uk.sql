set search_path = eder;
set role to eder2019_owner;

alter table "annios_personas" add constraint "annio debe ser unico" unique ("operativo", "enc", "hogar", "p0", "annio");
alter table "annios_hijos" add constraint "annio debe ser unico para annios_hijos" unique ("operativo", "enc", "hogar", "p0", "hijo", "annio_h");
alter table "annios_conyuges" add constraint "annio debe ser unico para annio_conyuge" unique ("operativo", "enc", "hogar", "p0", "conyuge", "annio_c");
set search_path = eder;
set role to eder2019_owner;

alter table "annios_personas" add constraint "annios_personas rama REL" foreign key ("rama") references "rama" ("rama")  on update cascade;
alter table "annios_personas" add constraint "annios_personas ocupacion REL" foreign key ("ocu") references "ocupacion" ("ocupacion")  on update cascade;


alter table "personas" add constraint "personas rama madre REL" foreign key ("rama_madre") references "rama" ("rama")  on update cascade;
alter table "personas" add constraint "personas ocupacion madre REL" foreign key ("ocu_madre") references "ocupacion" ("ocupacion")  on update cascade;
alter table "personas" add constraint "personas rama padre REL" foreign key ("rama_padre") references "rama" ("rama")  on update cascade;
alter table "personas" add constraint "personas ocupacion padre REL" foreign key ("ocu_padre") references "ocupacion" ("ocupacion")  on update cascade;
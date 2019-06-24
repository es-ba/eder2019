set role eder2019_owner;
set search_path=eder;

grant select, insert, update, delete on "hogares" to eder2019_admin;
grant select, insert, update, delete on "visitas_hogar" to eder2019_admin;
grant select, insert, update, delete on "personas" to eder2019_admin;
grant select, insert, update, delete on "conyuges" to eder2019_admin;
grant select, insert, update, delete on "hijos" to eder2019_admin;
grant select, insert, update, delete on "visitas_personas" to eder2019_admin;
grant select, insert, update, delete on "annios_personas" to eder2019_admin;
grant select, insert, update, delete on "annios_conyuges" to eder2019_admin;
grant select, insert, update, delete on "annios_hijos" to eder2019_admin;
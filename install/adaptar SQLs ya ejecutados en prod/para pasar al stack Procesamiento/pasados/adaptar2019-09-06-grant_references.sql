
set search_path = eder;
set role to eder2019_owner;

GRANT REFERENCES ON "tem" TO eder2019_admin;
GRANT REFERENCES ON "hogares" TO eder2019_admin;
GRANT REFERENCES ON "personas" TO eder2019_admin;
GRANT REFERENCES ON "conyuges" TO eder2019_admin;
GRANT REFERENCES ON "hijos" TO eder2019_admin;
GRANT REFERENCES ON "visitas_hogar" TO eder2019_admin;
GRANT REFERENCES ON "visitas_personas" TO eder2019_admin;
GRANT REFERENCES ON "annios_personas" TO eder2019_admin;
GRANT REFERENCES ON "annios_conyuges" TO eder2019_admin;
GRANT REFERENCES ON "annios_hijos" TO eder2019_admin;
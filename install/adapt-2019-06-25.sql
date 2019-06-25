set role eder2019_owner;
set search_path=eder;

DROP TABLE annios_hijos;
DROP TABLE annios_conyuges;
DROP TABLE annios_personas;
DROP TABLE visitas_personas;
DROP TABLE hijos;
DROP TABLE conyuges;
DROP TABLE personas;
DROP TABLE visitas_hogar;
DROP TABLE hogares;


create table "hogares" (
  "operativo" text, 
  "enc" text, 
  "id_caso" text, 
  "vh" bigint, 
  "hogar" bigint, 
  "entrea" bigint, 
  "f_realiz_o" date, 
  "nombrer" text, 
  "v1" bigint, 
  "total_h" bigint, 
  "f1_f1_1" bigint, 
  "f1_f1_2" bigint, 
  "f1_f1_3" bigint, 
  "cho_m" bigint, 
  "respond" bigint, 
  "total_m" bigint, 
  "total_r" bigint, 
  "m_selec" bigint, 
  "t1_a" bigint, 
  "razon" bigint, 
  "razon_1" bigint, 
  "razon_2" bigint, 
  "razon_3" bigint, 
  "razon_4" bigint, 
  "razon_5" bigint, 
  "razon_6" bigint, 
  "esp6_4" text, 
  "razon_7" bigint, 
  "razon_8" bigint, 
  "razon_9" bigint, 
  "telefono_fijo" text, 
  "telefono_movil" text, 
  "s1a1_obs" text
, primary key ("operativo", "enc", "hogar")
);
grant select, insert, update, delete on "hogares" to eder2019_admin;
grant all on "hogares" to eder2019_owner;



create table "personas" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "p1" text, 
  "p2" bigint, 
  "p3a" date, 
  "p3b" bigint, 
  "seleccion" bigint, 
  "p4" bigint, 
  "e2" bigint, 
  "e6a" bigint, 
  "e12a" bigint, 
  "e13" bigint, 
  "e16a" bigint, 
  "ti7" bigint, 
  "ti1" bigint, 
  "ti2" text, 
  "ti3" bigint, 
  "ti4" interval, 
  "ti6" bigint, 
  "espti6_4" text, 
  "eder1_1mes" bigint, 
  "eder1_1annio" bigint, 
  "retro" bigint, 
  "eder13_0" bigint, 
  "eder13_1" bigint, 
  "esp13_1_2" text, 
  "esp13_1_3" text, 
  "esp13_1_4" text, 
  "eder13_2" bigint, 
  "eder13_3" bigint, 
  "eder13_4" bigint, 
  "eder13_5" bigint, 
  "eder13_6" bigint, 
  "eder13_7" text, 
  "eder13_7h" text, 
  "eder13_8" text, 
  "eder13_9" bigint, 
  "eder13_10" text, 
  "eder14_0" bigint, 
  "eder14_1" bigint, 
  "esp14_1_2" text, 
  "esp_14_1_3" text, 
  "esp_14_1_4" text, 
  "eder14_2" bigint, 
  "eder14_3" bigint, 
  "eder14_4" bigint, 
  "eder14_5" bigint, 
  "eder14_6" bigint, 
  "eder14_7" text, 
  "eder14_7h" text, 
  "eder14_8" text, 
  "eder14_9" bigint, 
  "eder14_10" text, 
  "eder15_1" bigint, 
  "eder15_2" bigint, 
  "eder16" bigint, 
  "observaciones" text, 
  "ti5" interval, 
  "f2_fin" bigint, 
  "f3_fin" bigint, 
  "f4_fin" bigint, 
  "f5_fin" bigint, 
  "f5_10_fin" bigint, 
  "f6_2a_fin" bigint, 
  "f6_2b_fin" bigint, 
  "f6_2c_fin" bigint, 
  "f6_2d_fin" bigint, 
  "f6_2e_fin" bigint, 
  "f6_3_fin" bigint, 
  "f7_3_fin" bigint, 
  "f7_4_fin" bigint, 
  "f7_5_fin" bigint, 
  "f7_6_fin" bigint, 
  "f7_7_fin" bigint, 
  "f8_padre_fin" bigint, 
  "f9_1_fin" bigint, 
  "f9_2_fin" bigint, 
  "f9_3_fin" bigint, 
  "f10_padre_fin" bigint, 
  "f11_fin" bigint, 
  "f12_1_fin" bigint, 
  "f12_1b_fin" bigint, 
  "f12_1c_fin" bigint, 
  "f12_1d_fin" bigint, 
  "f12_1e_fin" bigint, 
  "f12_1f_fin" bigint, 
  "f12_3_fin" bigint, 
  "eder2_1" bigint, 
  "eder2_1_2_esp" text, 
  "eder2_1_3_esp" text, 
  "eder2_1_4_esp" text, 
  "eder2_2" bigint, 
  "eder3_1" bigint, 
  "eder4_1" bigint, 
  "eder4_4" bigint, 
  "eder4_5" bigint, 
  "eder4_6" bigint, 
  "eder5_1" bigint, 
  "eder6_1" bigint, 
  "eder6_2a_dis" bigint, 
  "eder6_2b_dis" bigint, 
  "eder6_2c_dis" bigint, 
  "eder6_2d_dis" bigint, 
  "eder6_2e_dis" bigint, 
  "eder7_1" bigint, 
  "eder7_1a" bigint, 
  "eder7_2" bigint, 
  "eder7_2b" bigint, 
  "eder7_3_dis" bigint, 
  "eder7_4_dis" bigint, 
  "eder7_5_dis" bigint, 
  "eder7_6_dis" bigint, 
  "eder7_7_dis" bigint, 
  "eder8_1" bigint, 
  "f_cony" bigint, 
  "eder9_1_dis" bigint, 
  "eder9_2_dis" bigint, 
  "eder9_3_dis" bigint, 
  "eder10_1" bigint, 
  "eder10_1a" bigint, 
  "f_hijos" bigint, 
  "eder10_9" bigint, 
  "eder11_1" bigint, 
  "eder11_2" bigint, 
  "eder11_2a" bigint, 
  "eder12_1a_dis" bigint, 
  "eder12_1b_dis" bigint, 
  "eder12_1c_dis" bigint, 
  "eder12_1d_dis" bigint, 
  "eder12_1e_dis" bigint, 
  "eder12_1f_dis" bigint, 
  "eder12_3_dis" bigint
, primary key ("operativo", "enc", "hogar", "p0")
);
grant select, insert, update, delete on "personas" to eder2019_admin;
grant all on "personas" to eder2019_owner;



create table "conyuges" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "f8_fin" bigint, 
  "conyuge" bigint, 
  "eder8_2a" text, 
  "eder8_2b" bigint, 
  "eder8_3c" bigint, 
  "eder8_6pie" bigint
, primary key ("operativo", "enc", "hogar", "p0", "conyuge")
);
grant select, insert, update, delete on "conyuges" to eder2019_admin;
grant all on "conyuges" to eder2019_owner;



create table "hijos" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "f10_fin" bigint, 
  "hijo" bigint, 
  "eder10_2a" text, 
  "eder10_2b" bigint, 
  "eder10_3" bigint, 
  "eder10_4" bigint, 
  "eder10_5" bigint, 
  "eder10_6" bigint, 
  "eder2_esp" bigint
, primary key ("operativo", "enc", "hogar", "p0", "hijo")
);
grant select, insert, update, delete on "hijos" to eder2019_admin;
grant all on "hijos" to eder2019_owner;



create table "visitas_hogar" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "visita" bigint, 
  "visita_fecha" date, 
  "visita_hora" interval, 
  "visita_obs" text
, primary key ("operativo", "enc", "hogar", "visita")
);
grant select, insert, update, delete on "visitas_hogar" to eder2019_admin;
grant all on "visitas_hogar" to eder2019_owner;



create table "visitas_personas" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "visita_p" bigint, 
  "ti7_fecha" date, 
  "ti7_hora" interval, 
  "ti7_obs" text
, primary key ("operativo", "enc", "hogar", "p0", "visita_p")
);
grant select, insert, update, delete on "visitas_personas" to eder2019_admin;
grant all on "visitas_personas" to eder2019_owner;



create table "annios_personas" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "annio" bigint, 
  "edad" bigint, 
  "eder2_3" bigint, 
  "eder2_3_2_esp" text, 
  "eder2_3_3_esp" text, 
  "eder2_3_4_esp" text, 
  "eder3_2" bigint, 
  "eder3_3" bigint, 
  "eder3_4" bigint, 
  "eder3_5" bigint, 
  "eder3_6" bigint, 
  "eder3_7" bigint, 
  "eder4_2" bigint, 
  "eder4_3" bigint, 
  "eder5_2" bigint, 
  "eder5_3" text, 
  "eder5_3h" text, 
  "eder5_4" text, 
  "eder5_5" text, 
  "eder5_6" bigint, 
  "eder5_7" bigint, 
  "eder5_8" bigint, 
  "eder5_9" bigint, 
  "eder5_10" bigint, 
  "eder6_2a" bigint, 
  "eder6_2b" bigint, 
  "eder6_2c" bigint, 
  "eder6_2d" bigint, 
  "eder6_2e" bigint, 
  "eder6_3" bigint, 
  "eder7_3" bigint, 
  "eder7_4" bigint, 
  "eder7_5" bigint, 
  "eder7_6" bigint, 
  "eder7_7" bigint, 
  "eder9_1" bigint, 
  "eder9_2" bigint, 
  "eder9_3" bigint, 
  "eder11_3" bigint, 
  "eder12_1a" bigint, 
  "eder12_1b" bigint, 
  "eder12_1c" bigint, 
  "eder12_1d" bigint, 
  "eder12_1e" bigint, 
  "eder12_1f" bigint, 
  "eder12_4" bigint
, primary key ("operativo", "enc", "hogar", "p0", "edad")
);
grant select, insert, update, delete on "annios_personas" to eder2019_admin;
grant all on "annios_personas" to eder2019_owner;



create table "annios_conyuges" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "conyuge" bigint, 
  "annio_c" bigint, 
  "edad_c" bigint, 
  "eder8_3" bigint, 
  "eder8_6" bigint
, primary key ("operativo", "enc", "hogar", "p0", "conyuge", "edad_c")
);
grant select, insert, update, delete on "annios_conyuges" to eder2019_admin;
grant all on "annios_conyuges" to eder2019_owner;



create table "annios_hijos" (
  "operativo" text, 
  "enc" text, 
  "hogar" bigint, 
  "p0" bigint, 
  "hijo" bigint, 
  "annio_h" bigint, 
  "edad_h" bigint, 
  "eder10_7" bigint
, primary key ("operativo", "enc", "hogar", "p0", "hijo", "edad_h")
);
grant select, insert, update, delete on "annios_hijos" to eder2019_admin;
grant all on "annios_hijos" to eder2019_owner;

--cons

alter table "hogares" add constraint "operativo<>''" check ("operativo"<>'');
alter table "hogares" alter column "operativo" set not null;
alter table "hogares" add constraint "enc<>''" check ("enc"<>'');
alter table "hogares" alter column "enc" set not null;
alter table "hogares" add constraint "id_caso<>''" check ("id_caso"<>'');
alter table "hogares" alter column "id_caso" set not null;
alter table "hogares" alter column "hogar" set not null;
alter table "hogares" add constraint "nombrer<>''" check ("nombrer"<>'');
alter table "hogares" add constraint "esp6_4<>''" check ("esp6_4"<>'');
alter table "hogares" add constraint "telefono_fijo<>''" check ("telefono_fijo"<>'');
alter table "hogares" add constraint "telefono_movil<>''" check ("telefono_movil"<>'');
alter table "hogares" add constraint "s1a1_obs<>''" check ("s1a1_obs"<>'');
alter table "hogares" add constraint "id_caso debe ser unico" unique ("operativo", "id_caso");
alter table "personas" add constraint "operativo<>''" check ("operativo"<>'');
alter table "personas" alter column "operativo" set not null;
alter table "personas" add constraint "enc<>''" check ("enc"<>'');
alter table "personas" alter column "enc" set not null;
alter table "personas" alter column "hogar" set not null;
alter table "personas" alter column "p0" set not null;
alter table "personas" add constraint "p1<>''" check ("p1"<>'');
alter table "personas" add constraint "ti2<>''" check ("ti2"<>'');
alter table "personas" add constraint "espti6_4<>''" check ("espti6_4"<>'');
alter table "personas" add constraint "esp13_1_2<>''" check ("esp13_1_2"<>'');
alter table "personas" add constraint "esp13_1_3<>''" check ("esp13_1_3"<>'');
alter table "personas" add constraint "esp13_1_4<>''" check ("esp13_1_4"<>'');
alter table "personas" add constraint "eder13_7<>''" check ("eder13_7"<>'');
alter table "personas" add constraint "eder13_7h<>''" check ("eder13_7h"<>'');
alter table "personas" add constraint "eder13_8<>''" check ("eder13_8"<>'');
alter table "personas" add constraint "eder13_10<>''" check ("eder13_10"<>'');
alter table "personas" add constraint "esp14_1_2<>''" check ("esp14_1_2"<>'');
alter table "personas" add constraint "esp_14_1_3<>''" check ("esp_14_1_3"<>'');
alter table "personas" add constraint "esp_14_1_4<>''" check ("esp_14_1_4"<>'');
alter table "personas" add constraint "eder14_7<>''" check ("eder14_7"<>'');
alter table "personas" add constraint "eder14_7h<>''" check ("eder14_7h"<>'');
alter table "personas" add constraint "eder14_8<>''" check ("eder14_8"<>'');
alter table "personas" add constraint "eder14_10<>''" check ("eder14_10"<>'');
alter table "personas" add constraint "observaciones<>''" check ("observaciones"<>'');
alter table "personas" add constraint "eder2_1_2_esp<>''" check ("eder2_1_2_esp"<>'');
alter table "personas" add constraint "eder2_1_3_esp<>''" check ("eder2_1_3_esp"<>'');
alter table "personas" add constraint "eder2_1_4_esp<>''" check ("eder2_1_4_esp"<>'');
alter table "conyuges" add constraint "operativo<>''" check ("operativo"<>'');
alter table "conyuges" alter column "operativo" set not null;
alter table "conyuges" add constraint "enc<>''" check ("enc"<>'');
alter table "conyuges" alter column "enc" set not null;
alter table "conyuges" alter column "hogar" set not null;
alter table "conyuges" alter column "p0" set not null;
alter table "conyuges" alter column "conyuge" set not null;
alter table "conyuges" add constraint "eder8_2a<>''" check ("eder8_2a"<>'');
alter table "hijos" add constraint "operativo<>''" check ("operativo"<>'');
alter table "hijos" alter column "operativo" set not null;
alter table "hijos" add constraint "enc<>''" check ("enc"<>'');
alter table "hijos" alter column "enc" set not null;
alter table "hijos" alter column "hogar" set not null;
alter table "hijos" alter column "p0" set not null;
alter table "hijos" alter column "hijo" set not null;
alter table "hijos" add constraint "eder10_2a<>''" check ("eder10_2a"<>'');
alter table "visitas_hogar" add constraint "operativo<>''" check ("operativo"<>'');
alter table "visitas_hogar" alter column "operativo" set not null;
alter table "visitas_hogar" add constraint "enc<>''" check ("enc"<>'');
alter table "visitas_hogar" alter column "enc" set not null;
alter table "visitas_hogar" alter column "hogar" set not null;
alter table "visitas_hogar" alter column "visita" set not null;
alter table "visitas_hogar" add constraint "visita_obs<>''" check ("visita_obs"<>'');
alter table "visitas_personas" add constraint "operativo<>''" check ("operativo"<>'');
alter table "visitas_personas" alter column "operativo" set not null;
alter table "visitas_personas" add constraint "enc<>''" check ("enc"<>'');
alter table "visitas_personas" alter column "enc" set not null;
alter table "visitas_personas" alter column "hogar" set not null;
alter table "visitas_personas" alter column "p0" set not null;
alter table "visitas_personas" alter column "visita_p" set not null;
alter table "visitas_personas" add constraint "ti7_obs<>''" check ("ti7_obs"<>'');
alter table "annios_personas" add constraint "operativo<>''" check ("operativo"<>'');
alter table "annios_personas" alter column "operativo" set not null;
alter table "annios_personas" add constraint "enc<>''" check ("enc"<>'');
alter table "annios_personas" alter column "enc" set not null;
alter table "annios_personas" alter column "hogar" set not null;
alter table "annios_personas" alter column "p0" set not null;
alter table "annios_personas" alter column "edad" set not null;
alter table "annios_personas" add constraint "eder2_3_2_esp<>''" check ("eder2_3_2_esp"<>'');
alter table "annios_personas" add constraint "eder2_3_3_esp<>''" check ("eder2_3_3_esp"<>'');
alter table "annios_personas" add constraint "eder2_3_4_esp<>''" check ("eder2_3_4_esp"<>'');
alter table "annios_personas" add constraint "eder5_3<>''" check ("eder5_3"<>'');
alter table "annios_personas" add constraint "eder5_3h<>''" check ("eder5_3h"<>'');
alter table "annios_personas" add constraint "eder5_4<>''" check ("eder5_4"<>'');
alter table "annios_personas" add constraint "eder5_5<>''" check ("eder5_5"<>'');
alter table "annios_conyuges" add constraint "operativo<>''" check ("operativo"<>'');
alter table "annios_conyuges" alter column "operativo" set not null;
alter table "annios_conyuges" add constraint "enc<>''" check ("enc"<>'');
alter table "annios_conyuges" alter column "enc" set not null;
alter table "annios_conyuges" alter column "hogar" set not null;
alter table "annios_conyuges" alter column "p0" set not null;
alter table "annios_conyuges" alter column "conyuge" set not null;
alter table "annios_conyuges" alter column "edad_c" set not null;
alter table "annios_hijos" add constraint "operativo<>''" check ("operativo"<>'');
alter table "annios_hijos" alter column "operativo" set not null;
alter table "annios_hijos" add constraint "enc<>''" check ("enc"<>'');
alter table "annios_hijos" alter column "enc" set not null;
alter table "annios_hijos" alter column "hogar" set not null;
alter table "annios_hijos" alter column "p0" set not null;
alter table "annios_hijos" alter column "hijo" set not null;
alter table "annios_hijos" alter column "edad_h" set not null;

-- FKs
alter table "hogares" add constraint "hogares tem REL" foreign key ("operativo", "enc") references "tem" ("operativo", "enc")  on update cascade;
alter table "personas" add constraint "personas hogares REL" foreign key ("operativo", "enc", "hogar") references "hogares" ("operativo", "enc", "hogar")  on update cascade;
alter table "conyuges" add constraint "conyuges personas REL" foreign key ("operativo", "enc", "hogar", "p0") references "personas" ("operativo", "enc", "hogar", "p0")  on update cascade;
alter table "hijos" add constraint "hijos personas REL" foreign key ("operativo", "enc", "hogar", "p0") references "personas" ("operativo", "enc", "hogar", "p0")  on update cascade;
alter table "visitas_hogar" add constraint "visitas_hogar hogares REL" foreign key ("operativo", "enc", "hogar") references "hogares" ("operativo", "enc", "hogar")  on update cascade;
alter table "visitas_personas" add constraint "visitas_personas personas REL" foreign key ("operativo", "enc", "hogar", "p0") references "personas" ("operativo", "enc", "hogar", "p0")  on update cascade;
alter table "annios_personas" add constraint "annios_personas personas REL" foreign key ("operativo", "enc", "hogar", "p0") references "personas" ("operativo", "enc", "hogar", "p0")  on update cascade;
alter table "annios_conyuges" add constraint "annios_conyuges conyuges REL" foreign key ("operativo", "enc", "hogar", "p0", "conyuge") references "conyuges" ("operativo", "enc", "hogar", "p0", "conyuge")  on update cascade;
alter table "annios_hijos" add constraint "annios_hijos hijos REL" foreign key ("operativo", "enc", "hogar", "p0", "hijo") references "hijos" ("operativo", "enc", "hogar", "p0", "hijo")  on update cascade;

-- index
create index "operativo,enc 4 hogares IDX" ON "hogares" ("operativo", "enc");
create index "operativo,enc,hogar 4 personas IDX" ON "personas" ("operativo", "enc", "hogar");
create index "operativo,enc,hogar,p0 4 conyuges IDX" ON "conyuges" ("operativo", "enc", "hogar", "p0");
create index "operativo,enc,hogar,p0 4 hijos IDX" ON "hijos" ("operativo", "enc", "hogar", "p0");
create index "operativo,enc,hogar 4 visitas_hogar IDX" ON "visitas_hogar" ("operativo", "enc", "hogar");
create index "operativo,enc,hogar,p0 4 visitas_personas IDX" ON "visitas_personas" ("operativo", "enc", "hogar", "p0");
create index "operativo,enc,hogar,p0 4 annios_personas IDX" ON "annios_personas" ("operativo", "enc", "hogar", "p0");
create index "operativo,enc,hogar,p0,conyuge 4 annios_conyuges IDX" ON "annios_conyuges" ("operativo", "enc", "hogar", "p0", "conyuge");
create index "operativo,enc,hogar,p0,hijo 4 annios_hijos IDX" ON "annios_hijos" ("operativo", "enc", "hogar", "p0", "hijo");

-- enances

do $SQL_ENANCE$
 begin
PERFORM enance_table('hogares','operativo,enc,hogar');
PERFORM enance_table('personas','operativo,enc,hogar,p0');
PERFORM enance_table('conyuges','operativo,enc,hogar,p0,conyuge');
PERFORM enance_table('hijos','operativo,enc,hogar,p0,hijo');
PERFORM enance_table('visitas_hogar','operativo,enc,hogar,visita');
PERFORM enance_table('visitas_personas','operativo,enc,hogar,p0,visita_p');
PERFORM enance_table('annios_personas','operativo,enc,hogar,p0,edad');
PERFORM enance_table('annios_conyuges','operativo,enc,hogar,p0,conyuge,edad_c');
PERFORM enance_table('annios_hijos','operativo,enc,hogar,p0,hijo,edad_h');
end
$SQL_ENANCE$;
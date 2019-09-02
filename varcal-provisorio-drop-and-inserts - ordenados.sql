do $SQL_DUMP$
begin
    ----
    set search_path = eder;
    ----
    drop table if exists "eder2019_visitas_personas_calculada";
    ----
    drop table if exists "eder2019_visitas_hogar_calculada";
    ----
    drop table if exists "eder2019_annios_hijos_calculada";
    ----
    drop table if exists "eder2019_annios_conyuges_calculada";
    ----
    drop table if exists "eder2019_hijos_calculada";
    ----
    drop table if exists "eder2019_conyuges_calculada";
    ----
    drop table if exists "eder2019_annios_personas_calculada";
    ----
    drop table if exists "eder2019_personas_calculada";
    ----
    drop table if exists "eder2019_hogares_calculada";
    ----
    drop table if exists "eder2019_tem_calculada";

    ----
    create table "eder2019_annios_conyuges_calculada" (
    "operativo" text, 
    "enc" text, 
    "hogar" bigint, 
    "p0" bigint, 
    "conyuge" bigint, 
    "edad_c" bigint
    , primary key ("operativo", "enc", "hogar", "p0", "conyuge", "edad_c")
    );
    grant select, insert, update, references on "eder2019_annios_conyuges_calculada" to eder2019_admin;
    grant all on "eder2019_annios_conyuges_calculada" to eder2019_owner;



    create table "eder2019_annios_hijos_calculada" (
    "operativo" text, 
    "enc" text, 
    "hogar" bigint, 
    "p0" bigint, 
    "hijo" bigint, 
    "edad_h" bigint
    , primary key ("operativo", "enc", "hogar", "p0", "hijo", "edad_h")
    );
    grant select, insert, update, references on "eder2019_annios_hijos_calculada" to eder2019_admin;
    grant all on "eder2019_annios_hijos_calculada" to eder2019_owner;



    create table "eder2019_annios_personas_calculada" (
    "operativo" text, 
    "enc" text, 
    "hogar" bigint, 
    "p0" bigint, 
    "edad" bigint
    , primary key ("operativo", "enc", "hogar", "p0", "edad")
    );
    grant select, insert, update, references on "eder2019_annios_personas_calculada" to eder2019_admin;
    grant all on "eder2019_annios_personas_calculada" to eder2019_owner;



    create table "eder2019_conyuges_calculada" (
    "operativo" text, 
    "enc" text, 
    "hogar" bigint, 
    "p0" bigint, 
    "conyuge" bigint
    , primary key ("operativo", "enc", "hogar", "p0", "conyuge")
    );
    grant select, insert, update, references on "eder2019_conyuges_calculada" to eder2019_admin;
    grant all on "eder2019_conyuges_calculada" to eder2019_owner;



    create table "eder2019_hijos_calculada" (
    "operativo" text, 
    "enc" text, 
    "hogar" bigint, 
    "p0" bigint, 
    "hijo" bigint
    , primary key ("operativo", "enc", "hogar", "p0", "hijo")
    );
    grant select, insert, update, references on "eder2019_hijos_calculada" to eder2019_admin;
    grant all on "eder2019_hijos_calculada" to eder2019_owner;



    create table "eder2019_hogares_calculada" (
    "operativo" text, 
    "enc" text, 
    "hogar" bigint, 
    "cant_pers" bigint, 
    "cant_tia" bigint
    , primary key ("operativo", "enc", "hogar")
    );
    grant select, insert, update, references on "eder2019_hogares_calculada" to eder2019_admin;
    grant all on "eder2019_hogares_calculada" to eder2019_owner;



    create table "eder2019_personas_calculada" (
    "operativo" text, 
    "enc" text, 
    "hogar" bigint, 
    "p0" bigint, 
    "cant_cony" bigint, 
    "cant_hijo" bigint, 
    "cant_eder4_2y3_con_dato" bigint, 
    "cant_eder6_3_con_dato" bigint, 
    "cant_eder6_2a_con_dato" bigint, 
    "cant_eder6_2b_con_dato" bigint, 
    "cant_eder6_2c_con_dato" bigint, 
    "cant_eder6_2d_con_dato" bigint, 
    "cant_eder6_2e_con_dato" bigint, 
    "cant_eder5_10_con_dato" bigint
    , primary key ("operativo", "enc", "hogar", "p0")
    );
    grant select, insert, update, references on "eder2019_personas_calculada" to eder2019_admin;
    grant all on "eder2019_personas_calculada" to eder2019_owner;



    create table "eder2019_tem_calculada" (
    "operativo" text, 
    "enc" text, 
    "cant_hog" bigint
    , primary key ("operativo", "enc")
    );
    grant select, insert, update, references on "eder2019_tem_calculada" to eder2019_admin;
    grant all on "eder2019_tem_calculada" to eder2019_owner;



    create table "eder2019_visitas_hogar_calculada" (
    "operativo" text, 
    "enc" text, 
    "hogar" bigint, 
    "visita" bigint
    , primary key ("operativo", "enc", "hogar", "visita")
    );
    grant select, insert, update, references on "eder2019_visitas_hogar_calculada" to eder2019_admin;
    grant all on "eder2019_visitas_hogar_calculada" to eder2019_owner;



    create table "eder2019_visitas_personas_calculada" (
    "operativo" text, 
    "enc" text, 
    "hogar" bigint, 
    "p0" bigint, 
    "visita_p" bigint
    , primary key ("operativo", "enc", "hogar", "p0", "visita_p")
    );
    grant select, insert, update, references on "eder2019_visitas_personas_calculada" to eder2019_admin;
    grant all on "eder2019_visitas_personas_calculada" to eder2019_owner;



    -- conss
    alter table "eder2019_annios_conyuges_calculada" add constraint "operativo<>''" check ("operativo"<>'');
    alter table "eder2019_annios_conyuges_calculada" add constraint "enc<>''" check ("enc"<>'');
    alter table "eder2019_annios_hijos_calculada" add constraint "operativo<>''" check ("operativo"<>'');
    alter table "eder2019_annios_hijos_calculada" add constraint "enc<>''" check ("enc"<>'');
    alter table "eder2019_annios_personas_calculada" add constraint "operativo<>''" check ("operativo"<>'');
    alter table "eder2019_annios_personas_calculada" add constraint "enc<>''" check ("enc"<>'');
    alter table "eder2019_conyuges_calculada" add constraint "operativo<>''" check ("operativo"<>'');
    alter table "eder2019_conyuges_calculada" add constraint "enc<>''" check ("enc"<>'');
    alter table "eder2019_hijos_calculada" add constraint "operativo<>''" check ("operativo"<>'');
    alter table "eder2019_hijos_calculada" add constraint "enc<>''" check ("enc"<>'');
    alter table "eder2019_hogares_calculada" add constraint "operativo<>''" check ("operativo"<>'');
    alter table "eder2019_hogares_calculada" add constraint "enc<>''" check ("enc"<>'');
    alter table "eder2019_personas_calculada" add constraint "operativo<>''" check ("operativo"<>'');
    alter table "eder2019_personas_calculada" add constraint "enc<>''" check ("enc"<>'');
    alter table "eder2019_tem_calculada" add constraint "operativo<>''" check ("operativo"<>'');
    alter table "eder2019_tem_calculada" add constraint "enc<>''" check ("enc"<>'');
    alter table "eder2019_visitas_hogar_calculada" add constraint "operativo<>''" check ("operativo"<>'');
    alter table "eder2019_visitas_hogar_calculada" add constraint "enc<>''" check ("enc"<>'');
    alter table "eder2019_visitas_personas_calculada" add constraint "operativo<>''" check ("operativo"<>'');
    alter table "eder2019_visitas_personas_calculada" add constraint "enc<>''" check ("enc"<>'');
    -- FKs
    alter table "eder2019_annios_conyuges_calculada" add constraint "eder2019_annios_conyuges_calculada annios_conyuges REL" foreign key ("operativo", "enc", "hogar", "p0", "conyuge", "edad_c") references "annios_conyuges" ("operativo", "enc", "hogar", "p0", "conyuge", "edad_c")  on delete cascade on update cascade;
    alter table "eder2019_annios_hijos_calculada" add constraint "eder2019_annios_hijos_calculada annios_hijos REL" foreign key ("operativo", "enc", "hogar", "p0", "hijo", "edad_h") references "annios_hijos" ("operativo", "enc", "hogar", "p0", "hijo", "edad_h")  on delete cascade on update cascade;
    alter table "eder2019_annios_personas_calculada" add constraint "eder2019_annios_personas_calculada annios_personas REL" foreign key ("operativo", "enc", "hogar", "p0", "edad") references "annios_personas" ("operativo", "enc", "hogar", "p0", "edad")  on delete cascade on update cascade;
    alter table "eder2019_conyuges_calculada" add constraint "eder2019_conyuges_calculada conyuges REL" foreign key ("operativo", "enc", "hogar", "p0", "conyuge") references "conyuges" ("operativo", "enc", "hogar", "p0", "conyuge")  on delete cascade on update cascade;
    alter table "eder2019_hijos_calculada" add constraint "eder2019_hijos_calculada hijos REL" foreign key ("operativo", "enc", "hogar", "p0", "hijo") references "hijos" ("operativo", "enc", "hogar", "p0", "hijo")  on delete cascade on update cascade;
    alter table "eder2019_hogares_calculada" add constraint "eder2019_hogares_calculada hogares REL" foreign key ("operativo", "enc", "hogar") references "hogares" ("operativo", "enc", "hogar")  on delete cascade on update cascade;
    alter table "eder2019_personas_calculada" add constraint "eder2019_personas_calculada personas REL" foreign key ("operativo", "enc", "hogar", "p0") references "personas" ("operativo", "enc", "hogar", "p0")  on delete cascade on update cascade;
    alter table "eder2019_tem_calculada" add constraint "eder2019_tem_calculada tem REL" foreign key ("operativo", "enc") references "tem" ("operativo", "enc")  on delete cascade on update cascade;
    alter table "eder2019_visitas_hogar_calculada" add constraint "eder2019_visitas_hogar_calculada visitas_hogar REL" foreign key ("operativo", "enc", "hogar", "visita") references "visitas_hogar" ("operativo", "enc", "hogar", "visita")  on delete cascade on update cascade;
    alter table "eder2019_visitas_personas_calculada" add constraint "eder2019_visitas_personas_calculada visitas_personas REL" foreign key ("operativo", "enc", "hogar", "p0", "visita_p") references "visitas_personas" ("operativo", "enc", "hogar", "p0", "visita_p")  on delete cascade on update cascade;
    -- index
    create index "eder2019_annios_conyuges_calculada annios_conyuges IDX" ON "eder2019_annios_conyuges_calculada" ("operativo", "enc", "hogar", "p0", "conyuge", "edad_c");
    create index "eder2019_annios_hijos_calculada annios_hijos IDX" ON "eder2019_annios_hijos_calculada" ("operativo", "enc", "hogar", "p0", "hijo", "edad_h");
    create index "eder2019_annios_personas_calculada annios_personas IDX" ON "eder2019_annios_personas_calculada" ("operativo", "enc", "hogar", "p0", "edad");
    create index "eder2019_conyuges_calculada conyuges IDX" ON "eder2019_conyuges_calculada" ("operativo", "enc", "hogar", "p0", "conyuge");
    create index "operativo,enc,hogar,p0,hijo 4 eder2019_hijos_calculada IDX" ON "eder2019_hijos_calculada" ("operativo", "enc", "hogar", "p0", "hijo");
    create index "operativo,enc,hogar 4 eder2019_hogares_calculada IDX" ON "eder2019_hogares_calculada" ("operativo", "enc", "hogar");
    create index "operativo,enc,hogar,p0 4 eder2019_personas_calculada IDX" ON "eder2019_personas_calculada" ("operativo", "enc", "hogar", "p0");
    create index "operativo,enc 4 eder2019_tem_calculada IDX" ON "eder2019_tem_calculada" ("operativo", "enc");
    create index "eder2019_visitas_hogar_calculada visitas_hogar IDX" ON "eder2019_visitas_hogar_calculada" ("operativo", "enc", "hogar", "visita");
    create index "eder2019_visitas_personas_calculada visitas_personas IDX" ON "eder2019_visitas_personas_calculada" ("operativo", "enc", "hogar", "p0", "visita_p");
    -- functions

    ----
    do $SQL_ENANCE$
    begin
    PERFORM enance_table('eder2019_annios_conyuges_calculada','operativo,enc,hogar,p0,conyuge,edad_c');
    PERFORM enance_table('eder2019_annios_hijos_calculada','operativo,enc,hogar,p0,hijo,edad_h');
    PERFORM enance_table('eder2019_annios_personas_calculada','operativo,enc,hogar,p0,edad');
    PERFORM enance_table('eder2019_conyuges_calculada','operativo,enc,hogar,p0,conyuge');
    PERFORM enance_table('eder2019_hijos_calculada','operativo,enc,hogar,p0,hijo');
    PERFORM enance_table('eder2019_hogares_calculada','operativo,enc,hogar');
    PERFORM enance_table('eder2019_personas_calculada','operativo,enc,hogar,p0');
    PERFORM enance_table('eder2019_tem_calculada','operativo,enc');
    PERFORM enance_table('eder2019_visitas_hogar_calculada','operativo,enc,hogar,visita');
    PERFORM enance_table('eder2019_visitas_personas_calculada','operativo,enc,hogar,p0,visita_p');
    end
    $SQL_ENANCE$;
    ----
    INSERT INTO "eder2019_tem_calculada" ("operativo","enc") SELECT "operativo","enc" FROM "tem";
    INSERT INTO "eder2019_hogares_calculada" ("operativo","enc","hogar") SELECT "operativo","enc","hogar" FROM "hogares";
    INSERT INTO "eder2019_personas_calculada" ("operativo","enc","hogar","p0") SELECT "operativo","enc","hogar","p0" FROM "personas";
    INSERT INTO "eder2019_conyuges_calculada" ("operativo","enc","hogar","p0","conyuge") SELECT "operativo","enc","hogar","p0","conyuge" FROM "conyuges";
    INSERT INTO "eder2019_hijos_calculada" ("operativo","enc","hogar","p0","hijo") SELECT "operativo","enc","hogar","p0","hijo" FROM "hijos";
    INSERT INTO "eder2019_visitas_hogar_calculada" ("operativo","enc","hogar","visita") SELECT "operativo","enc","hogar","visita" FROM "visitas_hogar";
    INSERT INTO "eder2019_visitas_personas_calculada" ("operativo","enc","hogar","p0","visita_p") SELECT "operativo","enc","hogar","p0","visita_p" FROM "visitas_personas";
    INSERT INTO "eder2019_annios_personas_calculada" ("operativo","enc","hogar","p0","edad") SELECT "operativo","enc","hogar","p0","edad" FROM "annios_personas";
    INSERT INTO "eder2019_annios_conyuges_calculada" ("operativo","enc","hogar","p0","conyuge","edad_c") SELECT "operativo","enc","hogar","p0","conyuge","edad_c" FROM "annios_conyuges";
    INSERT INTO "eder2019_annios_hijos_calculada" ("operativo","enc","hogar","p0","hijo","edad_h") SELECT "operativo","enc","hogar","p0","hijo","edad_h" FROM "annios_hijos";
end
$SQL_DUMP$

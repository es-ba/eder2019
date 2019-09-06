set role to eder2019_admin;

drop table if exists "eder2019_annios_hijos_calculada";
drop table if exists "eder2019_annios_conyuges_calculada";
drop table if exists "eder2019_annios_personas_calculada";
drop table if exists "eder2019_visitas_personas_calculada";
drop table if exists "eder2019_visitas_hogar_calculada";
drop table if exists "eder2019_hijos_calculada";
drop table if exists "eder2019_conyuges_calculada";
drop table if exists "eder2019_personas_calculada";
drop table if exists "eder2019_hogares_calculada";
drop table if exists "eder2019_tem_calculada";

    DELETE FROM "eder2019_tem_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_hogares_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_personas_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_conyuges_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_hijos_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_visitas_hogar_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_visitas_personas_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_annios_personas_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_annios_conyuges_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    DELETE FROM "eder2019_annios_hijos_calculada" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    ----
    INSERT INTO "eder2019_tem_calculada" ("operativo","enc") SELECT "operativo","enc" FROM "tem" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_hogares_calculada" ("operativo","enc","hogar") SELECT "operativo","enc","hogar" FROM "hogares" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_personas_calculada" ("operativo","enc","hogar","p0") SELECT "operativo","enc","hogar","p0" FROM "personas" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_conyuges_calculada" ("operativo","enc","hogar","p0","conyuge") SELECT "operativo","enc","hogar","p0","conyuge" FROM "conyuges" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_hijos_calculada" ("operativo","enc","hogar","p0","hijo") SELECT "operativo","enc","hogar","p0","hijo" FROM "hijos" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_visitas_hogar_calculada" ("operativo","enc","hogar","visita") SELECT "operativo","enc","hogar","visita" FROM "visitas_hogar" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_visitas_personas_calculada" ("operativo","enc","hogar","p0","visita_p") SELECT "operativo","enc","hogar","p0","visita_p" FROM "visitas_personas" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_annios_personas_calculada" ("operativo","enc","hogar","p0","edad") SELECT "operativo","enc","hogar","p0","edad" FROM "annios_personas" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_annios_conyuges_calculada" ("operativo","enc","hogar","p0","conyuge","edad_c") SELECT "operativo","enc","hogar","p0","conyuge","edad_c" FROM "annios_conyuges" WHERE operativo=p_operativo AND "enc"=p_id_caso;
    INSERT INTO "eder2019_annios_hijos_calculada" ("operativo","enc","hogar","p0","hijo","edad_h") SELECT "operativo","enc","hogar","p0","hijo","edad_h" FROM "annios_hijos" WHERE operativo=p_operativo AND "enc"=p_id_caso;

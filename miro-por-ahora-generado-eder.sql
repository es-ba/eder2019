    UPDATE annios_personas
      SET 
        cant_cony_annio = annios_conyuges_agg.cant_cony_annio
      FROM "tem", 
        LATERAL (
          SELECT
            count(nullif(true,false)) as cant_cony_annio
          FROM "tem"
        ) annios_conyuges_agg
      WHERE "personas"."operativo"="annios_personas"."operativo" AND "personas"."enc"="annios_personas"."enc" AND "personas"."hogar"="annios_personas"."hogar" AND "personas"."p0"="annios_personas"."p0";
    UPDATE eder2019_hogares_calculada
      SET 
        cant_pers = personas_agg.cant_pers,
        cant_tia = personas_agg.cant_tia
      FROM "tem" JOIN "hogares" ON "tem"."operativo"="hogares"."operativo" AND "tem"."enc"="hogares"."enc" JOIN "personas" ON "hogares"."operativo"="personas"."operativo" AND "hogares"."enc"="personas"."enc" AND "hogares"."hogar"="personas"."hogar", 
        LATERAL (
          SELECT
            count(nullif(true,false)) as cant_pers,
            count(nullif(CASE WHEN informado("personas"."ti1") THEN true ELSE NULL END,false)) as cant_tia
          FROM "tem" JOIN "hogares" ON "tem"."operativo"="hogares"."operativo" AND "tem"."enc"="hogares"."enc" JOIN "personas" ON "hogares"."operativo"="personas"."operativo" AND "hogares"."enc"="personas"."enc" AND "hogares"."hogar"="personas"."hogar"
          WHERE/*this dont work --this.relVarPKsConditions(involvedTDs[0], involvedTDs[involvedTDs.length-1])*/
        ) personas_agg
      WHERE "hogares"."operativo"="eder2019_hogares_calculada"."operativo" AND "hogares"."enc"="eder2019_hogares_calculada"."enc" AND "hogares"."hogar"="eder2019_hogares_calculada"."hogar";
    UPDATE eder2019_personas_calculada
      SET 
        cant_cony = conyuges_agg.cant_cony,
        cant_hijo = hijos_agg.cant_hijo,
        cant_eder4_2y3_con_dato = annios_personas_agg.cant_eder4_2y3_con_dato,
        cant_eder6_3_con_dato = annios_personas_agg.cant_eder6_3_con_dato,
        cant_eder6_2a_con_dato = annios_personas_agg.cant_eder6_2a_con_dato,
        cant_eder6_2b_con_dato = annios_personas_agg.cant_eder6_2b_con_dato,
        cant_eder6_2c_con_dato = annios_personas_agg.cant_eder6_2c_con_dato,
        cant_eder6_2d_con_dato = annios_personas_agg.cant_eder6_2d_con_dato,
        cant_eder6_2e_con_dato = annios_personas_agg.cant_eder6_2e_con_dato,
        cant_eder5_10_con_dato = annios_personas_agg.cant_eder5_10_con_dato
      FROM "tem" JOIN "hogares" ON "tem"."operativo"="hogares"."operativo" AND "tem"."enc"="hogares"."enc" JOIN "personas" ON "hogares"."operativo"="personas"."operativo" AND "hogares"."enc"="personas"."enc" AND "hogares"."hogar"="personas"."hogar" JOIN "annios_personas" ON "personas"."operativo"="annios_personas"."operativo" AND "personas"."enc"="annios_personas"."enc" AND "personas"."hogar"="annios_personas"."hogar" AND "personas"."p0"="annios_personas"."p0", 
        LATERAL (
          SELECT
            count(nullif(true,false)) as cant_cony
          FROM "tem"
        ) conyuges_agg, 
        LATERAL (
          SELECT
            count(nullif(true,false)) as cant_hijo
          FROM "tem"
        ) hijos_agg, 
        LATERAL (
          SELECT
            count(nullif(CASE WHEN informado("annios_personas"."eder4_2") and informado("annios_personas"."eder4_3") THEN true ELSE NULL END,false)) as cant_eder4_2y3_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_3") THEN true ELSE NULL END,false)) as cant_eder6_3_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_2a") THEN true ELSE NULL END,false)) as cant_eder6_2a_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_2b") THEN true ELSE NULL END,false)) as cant_eder6_2b_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_2c") THEN true ELSE NULL END,false)) as cant_eder6_2c_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_2d") THEN true ELSE NULL END,false)) as cant_eder6_2d_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder6_2e") THEN true ELSE NULL END,false)) as cant_eder6_2e_con_dato,
            count(nullif(CASE WHEN informado("annios_personas"."eder5_10") THEN true ELSE NULL END,false)) as cant_eder5_10_con_dato
          FROM "tem" JOIN "hogares" ON "tem"."operativo"="hogares"."operativo" AND "tem"."enc"="hogares"."enc" JOIN "personas" ON "hogares"."operativo"="personas"."operativo" AND "hogares"."enc"="personas"."enc" AND "hogares"."hogar"="personas"."hogar" JOIN "annios_personas" ON "personas"."operativo"="annios_personas"."operativo" AND "personas"."enc"="annios_personas"."enc" AND "personas"."hogar"="annios_personas"."hogar" AND "personas"."p0"="annios_personas"."p0"
          WHERE/*this dont work*/this.relVarPKsConditions(involvedTDs[0], involvedTDs[involvedTDs.length-1])
        ) annios_personas_agg
      WHERE "personas"."operativo"="eder2019_personas_calculada"."operativo" AND "personas"."enc"="eder2019_personas_calculada"."enc" AND "personas"."hogar"="eder2019_personas_calculada"."hogar" AND "personas"."p0"="eder2019_personas_calculada"."p0";
    UPDATE eder2019_tem_calculada
      SET 
        cant_hog = hogares_agg.cant_hog
      FROM "tem", 
        LATERAL (
          SELECT
            count(nullif(true,false)) as cant_hog
          FROM "tem"
        ) hogares_agg
      WHERE "tem"."operativo"="eder2019_tem_calculada"."operativo" AND "tem"."enc"="eder2019_tem_calculada"."enc";
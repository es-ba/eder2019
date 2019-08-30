    UPDATE repsic191_grupo_personas_calculada
      SET 
        cant_0a14_mu = personas_agg.cant_0a14_mu,
        cant_0a14_no_obs = personas_agg.cant_0a14_no_obs,
        cant_0a14_tot = personas_agg.cant_0a14_tot,
        cant_0a14_va = personas_agg.cant_0a14_va,
        cant_15a18_mu = personas_agg.cant_15a18_mu,
        cant_15a18_no_obs = personas_agg.cant_15a18_no_obs,
        cant_15a18_tot = personas_agg.cant_15a18_tot,
        cant_15a18_va = personas_agg.cant_15a18_va,
        cant_19a59_mu = personas_agg.cant_19a59_mu,
        cant_19a59_no_obs = personas_agg.cant_19a59_no_obs,
        cant_19a59_tot = personas_agg.cant_19a59_tot,
        cant_19a59_va = personas_agg.cant_19a59_va,
        cant_60ymas_mu = personas_agg.cant_60ymas_mu,
        cant_60ymas_no_obs = personas_agg.cant_60ymas_no_obs,
        cant_60ymas_tot = personas_agg.cant_60ymas_tot,
        cant_60ymas_va = personas_agg.cant_60ymas_va,
        cant_no_obs_mu = personas_agg.cant_no_obs_mu,
        cant_no_obs_no_obs = personas_agg.cant_no_obs_no_obs,
        cant_no_obs_tot = personas_agg.cant_no_obs_tot,
        cant_no_obs_va = personas_agg.cant_no_obs_va,
        cant_tot_mu = personas_agg.cant_tot_mu,
        cant_tot_no_obs = personas_agg.cant_tot_no_obs,
        cant_tot_va = personas_agg.cant_tot_va,
        cant_refe = personas_agg.cant_refe
      FROM "grupo_personas" JOIN "personas" ON "grupo_personas"."operativo"="personas"."operativo" AND "grupo_personas"."id_caso"="personas"."id_caso",
        LATERAL (
          SELECT
            count(nullif(case when null2zero(personas.p3) >= 0 and null2zero(personas.p3) <= 14 and null2zero(personas.p2) = 2 then true else null end,false)) as cant_0a14_mu,
            count(nullif(case when null2zero(personas.p3) >= 0 and null2zero(personas.p3) <= 14 and (null2zero(personas.p2) = 88 or null2zero(personas.p2) = 99 or null2zero(personas.p2) = 777) then true else null end,false)) as cant_0a14_no_obs,
            count(nullif(case when null2zero(personas.p3) >= 0 and null2zero(personas.p3) <= 14 then true else null end,false)) as cant_0a14_tot,
            count(nullif(case when null2zero(personas.p3) >= 0 and null2zero(personas.p3) <= 14 and null2zero(personas.p2) = 1 then true else null end,false)) as cant_0a14_va,
            count(nullif(case when null2zero(personas.p3) >= 15 and null2zero(personas.p3) <= 18 and null2zero(personas.p2) = 2 then true else null end,false)) as cant_15a18_mu,
            count(nullif(case when null2zero(personas.p3) >= 15 and null2zero(personas.p3) <= 18 and (null2zero(personas.p2) = 88 or null2zero(personas.p2) = 99 or null2zero(personas.p2) = 777) then true else null end,false)) as cant_15a18_no_obs,
            count(nullif(case when null2zero(personas.p3) >= 15 and null2zero(personas.p3) <= 18 then true else null end,false)) as cant_15a18_tot,
            count(nullif(case when null2zero(personas.p3) >= 15 and null2zero(personas.p3) <= 18 and null2zero(personas.p2) = 1 then true else null end,false)) as cant_15a18_va,
            count(nullif(case when null2zero(personas.p3) >= 19 and null2zero(personas.p3) <= 59 and null2zero(personas.p2) = 2 then true else null end,false)) as cant_19a59_mu,
            count(nullif(case when null2zero(personas.p3) >= 19 and null2zero(personas.p3) <= 59 and (null2zero(personas.p2) = 88 or null2zero(personas.p2) = 99 or null2zero(personas.p2) = 777) then true else null end,false)) as cant_19a59_no_obs,
            count(nullif(case when null2zero(personas.p3) >= 19 and null2zero(personas.p3) <= 59 then true else null end,false)) as cant_19a59_tot,
            count(nullif(case when null2zero(personas.p3) >= 19 and null2zero(personas.p3) <= 59 and null2zero(personas.p2) = 1 then true else null end,false)) as cant_19a59_va,
            count(nullif(case when null2zero(personas.p3) >= 60 and null2zero(personas.p3) <= 150 and null2zero(personas.p2) = 2 then true else null end,false)) as cant_60ymas_mu,
            count(nullif(case when null2zero(personas.p3) >= 60 and null2zero(personas.p3) <= 150 and (null2zero(personas.p2) = 88 or null2zero(personas.p2) = 99 or null2zero(personas.p2) = 777) then true else null end,false)) as cant_60ymas_no_obs,
            count(nullif(case when null2zero(personas.p3) >= 60 and null2zero(personas.p3) <= 150 then true else null end,false)) as cant_60ymas_tot,
            count(nullif(case when null2zero(personas.p3) >= 60 and null2zero(personas.p3) <= 150 and null2zero(personas.p2) = 1 then true else null end,false)) as cant_60ymas_va,
            count(nullif(case when (null2zero(personas.p3) = 777 or null2zero(personas.p3) = 888 or null2zero(personas.p3) = 999) and null2zero(personas.p2) = 2 then true else null end,false)) as cant_no_obs_mu,
            count(nullif(case when (null2zero(personas.p3) = 777 or null2zero(personas.p3) = 888 or null2zero(personas.p3) = 999) and (null2zero(personas.p2) = 88 or null2zero(personas.p2) = 99 or null2zero(personas.p2) = 777) then true else null end,false)) as cant_no_obs_no_obs,
            count(nullif(case when null2zero(personas.p3) = 777 or null2zero(personas.p3) = 888 or null2zero(personas.p3) = 999 then true else null end,false)) as cant_no_obs_tot,
            count(nullif(case when (null2zero(personas.p3) = 777 or null2zero(personas.p3) = 888 or null2zero(personas.p3) = 999) and null2zero(personas.p2) = 1 then true else null end,false)) as cant_no_obs_va,
            count(nullif(case when null2zero(personas.p2) = 2 then true else null end,false)) as cant_tot_mu,
            count(nullif(case when null2zero(personas.p2) = 88 or null2zero(personas.p2) = 99 or null2zero(personas.p2) = 777 then true else null end,false)) as cant_tot_no_obs,
            count(nullif(case when null2zero(personas.p2) = 1 then true else null end,false)) as cant_tot_va,
            count(nullif(case when null2zero(personas.p1) = 1 then true else null end,false)) as cant_refe
          FROM "grupo_personas" JOIN "personas" ON "grupo_personas"."operativo"="personas"."operativo" AND "grupo_personas"."id_caso"="personas"."id_caso"
          WHERE"grupo_personas"."operativo"="personas"."operativo" AND "grupo_personas"."id_caso"="personas"."id_caso"
        ) personas_agg
      WHERE "grupo_personas"."operativo"="repsic191_grupo_personas_calculada"."operativo" AND "grupo_personas"."id_caso"="repsic191_grupo_personas_calculada"."id_caso";
    UPDATE repsic191_grupo_personas_calculada
      SET 
        cant_tot_tot = personas_agg.cant_tot_tot,
        cant_per = personas_agg.cant_per
      FROM "grupo_personas",
        LATERAL (
          SELECT
            count(nullif(true,false)) as cant_tot_tot,
            count(nullif(true,false)) as cant_per
          FROM "grupo_personas"
        ) personas_agg      
      WHERE "grupo_personas"."operativo"="repsic191_grupo_personas_calculada"."operativo" AND "grupo_personas"."id_caso"="repsic191_grupo_personas_calculada"."id_caso";
    UPDATE repsic191_personas_calculada
      SET 
        sexor = null2zero(referente.p2)
      FROM "grupo_personas" JOIN "personas" ON "grupo_personas"."operativo"="personas"."operativo" AND "grupo_personas"."id_caso"="personas"."id_caso" 
        LEFT JOIN (
          SELECT "referente".* 
            FROM "personas" "referente"
        ) "referente" ON "referente"."operativo"="grupo_personas"."operativo" AND "referente"."id_caso"="grupo_personas"."id_caso" AND "referente"."p0"='1'
      WHERE "personas"."operativo"="repsic191_personas_calculada"."operativo" AND "personas"."id_caso"="repsic191_personas_calculada"."id_caso" AND "personas"."p0"="repsic191_personas_calculada"."p0";
    UPDATE repsic191_supervision_calculada
      SET 
        cant_form = grupo_personas_agg.cant_form
      FROM "grupo_personas", 
        LATERAL (
          SELECT
            count(nullif(true,false)) as cant_form
          FROM "grupo_personas"
        ) grupo_personas_agg
      WHERE "supervision"."recorrido"="repsic191_supervision_calculada"."recorrido";
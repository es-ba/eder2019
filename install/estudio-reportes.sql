set search_path = eder;

select zona,
       count(*) as muestra
       ,count(case when rea is not null then 1 else null end) as con_novedad
       ,count(case when rea_p=1 then 1 else null end) as p_resp
       ,count(case when rea_p is distinct from 1 and rea = 1 then 1 else null end) as h_resp_sin_p
       ,count(case when rea_p=1 and (cohorte_sel is distinct from cohorte or sexo_sel is distinct from sexo) then 1 else null end) as desvios 
       ,count(case when rea=2 and norea like '8%' then 1 else null end) as rechazos
       ,count(case when rea=2 and norea like '7%' then 1 else null end) as ausentes
  from tem
  where enc like '4%'
  group by rollup (zona)
  order by zona;

select *
       , case when faltante>posibles then 'imposible' 
              when faltante>sin_novedad then 'imperativo recuperar'
              when sin_novedad>0 and faltante/(sin_novedad + (posibles-sin_novedad)*0.1)*100 > 50 then 'atención'
              when sin_novedad>0 and faltante/(sin_novedad + (posibles-sin_novedad)*0.1)*100 > 70 then 'difícil'
              when sin_novedad>0 and faltante/(sin_novedad + (posibles-sin_novedad)*0.1)*100 > 80 then 'muy difícil'
              when sin_novedad>0 and faltante/(sin_novedad + (posibles-sin_novedad)*0.1)*100 > 90 then 'comprometida'
              else null end as "situación"
       -- , round(case when sin_novedad>0 then faltante/sin_novedad*100 else null end,1) as "margen pesimista"
       , round(case when sin_novedad>0 then faltante/(sin_novedad + (posibles-sin_novedad)*0.1)*100
              else null end,1) as "efectividad necesaria"
       --, round(case when posibles>0 then faltante/posibles*100 else null end,1) as "margen optimista"
  from 
(select zona
      ,cohorte
      ,rango_edad
      ,sexo
      ,sum(muestra) as muestra
      ,sum(cuota) as cuota
      ,sum(rea_coincidente + rea_entrante) as rea
      ,sum(cuota - (rea_coincidente + rea_entrante)) as faltante
      ,sum(recuperable) as recuperable
      ,sum(norea) as norea
      
      ,sum(en_campo_sin_nov) as en_campo_sin_nov
      ,sum(no_salio_aun) as no_salio_aun
      -- ,sum(en_campo_sin_nov+no_salio_aun) as sin_nov_2
      
      ,sum(rea_coincidente) as rea_coincidente
      ,sum(rea_entrante) as rea_entrante
      ,sum(rea_saliente) as rea_saliente
      ,sum(rea_problemas) as rea_problemas
      ,sum(muestra - (norea + rea_saliente)) as posibles
      -- ,string_agg(son_entrantes, ', ') as son_entrantes
      -- ,string_agg(son_salientes, ', ') as son_salientes
      -- ,string_agg(son_problemas, ', ') as son_problemas
      ,sum(muestra - (recuperable + norea + rea_saliente+ rea_coincidente+rea_problemas)) as sin_novedad
      ,round(100.0-100.0*sum(en_campo_sin_nov+no_salio_aun)/sum(muestra),0) ||'% ~ '||round(100.0-100.0*sum(no_salio_aun)/sum(muestra),0)||'%' as "avance"
from (
select *, 
      (select string_agg(case when rea_p=1 and cohorte_sel is not null and sexo_sel is not null and (cohorte_sel <> cohorte or sexo_sel <> sexo) then enc else null end, ', ')
         from tem 
         where enc like '4%'
           and sexo_sel=x.sexo and cohorte_sel=x.cohorte and zona=x.zona 
         ) as son_entrantes,
      (select count(case when rea_p=1 and cohorte_sel is not null and sexo_sel is not null and (cohorte_sel <> cohorte or sexo_sel <> sexo) then 1 else null end)
         from tem 
         where enc like '4%'
           and sexo_sel=x.sexo and cohorte_sel=x.cohorte and zona=x.zona 
         ) as rea_entrante
  from (
select zona, cohorte, rango_edad, sexo, 
       count(*) as muestra
       ,cuota 
       ,count(case when rea_p=1 and (cohorte_sel = cohorte and sexo_sel = sexo) then 1 else null end) as rea_coincidente 
       ,string_agg(case when rea_p=1 and cohorte_sel is not null and sexo_sel is not null and (cohorte_sel <> cohorte or sexo_sel <> sexo) then enc else null end, ', ') as son_salientes
       ,count(case when rea_p=1 and cohorte_sel is not null and sexo_sel is not null and (cohorte_sel <> cohorte or sexo_sel <> sexo) then 1 else null end) as rea_saliente 
       ,string_agg(case when rea_p=1 and (cohorte_sel is null or sexo_sel is null) then enc else null end, ', ') as son_problemas
            ,count(case when rea_p=1 and (cohorte_sel is null or sexo_sel is null) then 1 else null end) as rea_problemas
       ,count(case when rea=2 and (norea like '8%' or norea like '7%') or rea=1 and rea_p is distinct from 1 then 1 else null end) as recuperable
       ,count(case when rea=2 and (norea not like '8%' and norea not like '7%') then 1 else null end) as norea
       ,count(case when rea is null and estado is not null then 1 else null end) as en_campo_sin_nov
       ,count(case when rea is null and estado is null then 1 else null end) as no_salio_aun
  from tem inner join cohortes using(cohorte)
       inner join cuotas using (cohorte, sexo, zona)
  where enc like '4%'
  group by zona, cohorte, rango_edad, sexo, cuota
  ) x
  ) x
group by grouping sets ((zona,cohorte,rango_edad,sexo),(cohorte,rango_edad,sexo),(zona),()) ) x
order by zona, rango_edad, sexo;

-- update hogares set entrea=entrea;  



-- select * from tem where enc = '418211';
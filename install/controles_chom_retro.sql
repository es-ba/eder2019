--mas de un conyuge actual
select operativo, enc, hogar, p0, count(*)
from eder2019_annios_conyuges_calculada join annios_conyuges using (operativo, enc, hogar, p0,conyuge, edad_c)
where annio_c='2019' and eder8_3_comp in (1,2,3,4,9) and eder8_6_comp=2
group by 1,2,3,4
having count(*)>1;

--cantidad de hijos
with n_hijos_actuales as (
select operativo, enc, hogar, p0, count(*)n_h_act
from eder2019_annios_hijos_calculada join annios_hijos using (operativo, enc, hogar, p0,hijo, edad_h)
where annio_h='2019' and eder10_7_comp =1 
group by 1,2,3,4
),    
n_hijos_hogar as (select operativo, enc, hogar, count(*) n_h
  from personas where p4=3
  group by 1,2,3               
)
select h.*, a.n_h_act from personas j join n_hijos_hogar h using (operativo, enc,hogar)
   left join n_hijos_actuales a on a.operativo=j.operativo and a.enc=j.enc and a.hogar=j.hogar and a.p0= j.p0 
where j.p4=1 and j.ti1=1 and n_h is  distinct from n_h_act
order by h.operativo, h.enc, h.hogar
-- ver si esta validado m_selec del hogar

total 497
coincide n_h=n_h_act 483
14 casos distin


--ESTARIA BUENO TENER 
    parentezco del seleccionado
    edad del registro con annio 2019 asi buscamos por clave
    cantidad de hijos convivientes
   

--jefe elegido
--------------
--conyuges
select count(*) --pc.p3a, ac0.annio_c, ac.*  
  from personas pj join personas pc on  pj.operativo=pc.operativo and pj.enc=pc.enc and pj.hogar=pc.hogar and pj.p4=1 and pj.ti1=1 and pc.p4=2
  left join eder2019_annios_conyuges_calculada ac on ac.operativo=pc.operativo and ac.enc=pc.enc and ac.hogar=pc.hogar and ac.p0=pj.p0 
  join annios_conyuges ac0 on ac.operativo=ac0.operativo and ac.enc=ac0.enc and ac.hogar=ac0.hogar and ac.p0=ac0.p0 and ac.conyuge=ac0.conyuge and ac.edad_c=ac0.edad_c
      and ac0.annio_c='2019'  and eder8_3_comp in (1,2,3,4,9) and eder8_6_comp=2
  join conyuges c on ac.operativo=c.operativo and ac.enc=c.enc and ac.hogar=c.hogar and ac.p0=c.p0 and ac.conyuge=c.conyuge    
  where (ac.conyuge is not null 
     and con_dato(pc.p3a) and date_part('year', pc.p3a) = eder8_2b) is  true; 

--hijos
select 
select count(*) --pc.p3a, ac0.annio_c, ac.*  
  from personas pj join personas ph on  pj.operativo=ph.operativo and pj.enc=ph.enc and pj.hogar=ph.hogar and pj.p4=1 and pj.ti1=1 and ph.p4=3
  left join eder2019_annios_hijos_calculada ah on ah.operativo=ph.operativo and ah.enc=ph.enc and ah.hogar=ph.hogar and ah.p0=pj.p0 
  join annios_hijos ah0 on ah.operativo=ah0.operativo and ah.enc=ah0.enc and ah.hogar=ah0.hogar and ah.p0=ah0.p0 and ah.hijo=ah0.hijo and ah.edad_h=ah0.edad_h
      and ah0.annio_h='2019'  and eder10_7_comp =1 
  join hijos h on ah.operativo=h.operativo and ah.enc=h.enc and ah.hogar=h.hogar and ah.p0=h.p0 and ah.hijo=h.hijo  and date_part('year', ph.p3a) = eder10_2b  
  join personas_calculada pp on 
  where (ah.hijo is not null 
    -- and con_dato(ph.p3a) and date_part('year', ph.p3a) = eder10_2b
        ) is not true; 
"eder2019"	"770205"	1	3	2
"eder2019"	"436708"	1	2	1
"eder2019"	"409110"	1	2	3
"eder2019"	"423303"	1	1	2
"eder2019"	"425609"	1	1	2
"eder2019"	"421906"	1	1	
"eder2019"	"433005"	1	3	1
"eder2019"	"414104"	1	3	2
"eder2019"	"429403"	1	1	2
"eder2019"	"432509"	1	1	2
"eder2019"	"427307"	1	1	2
"eder2019"	"421308"	1	2	3
"eder2019"	"437209"	1	3	5
"eder2019"	"430303"	1	1	2        


select operativo, enc, hogar, p0, count(*)
from eder2019_annios_conyuges_calculada join annios_conyuges using (operativo, enc, hogar, p0,conyuge, edad_c)
where annio_c='2019' and eder8_3_comp in (1,2,3,4,9) and eder8_6_comp=2
group by 1,2,3,4
having count(*)>1;

with hijos_actuales as (
  select operativo, enc, hogar, p0, hijo, edad_h, annio_h, eder10_2b , eder10_2a, row_number() over(partition by operativo, enc, hogar, p0 order by eder10_2b,hijo) orden_a
    from eder2019_annios_hijos_calculada join annios_hijos using (operativo, enc, hogar, p0,hijo, edad_h)
       join hijos using (operativo,enc,hogar,p0, hijo)
    where annio_h='2019' and eder10_7_comp =1
),n_hijos_actuales as (
select operativo, enc, hogar, p0, count(*)n_h_act
from hijos_actuales
group by 1,2,3,4
), 
hijos_hogar as (
  select operativo, enc, hogar, p0, p1,p2,p3a, p3b, date_part('year',p3a) annio_nac, row_number() over(partition by operativo, enc, hogar order by p3a,p0) orden_h
     from personas where p4=3  
), n_hijos_hogar as (select operativo, enc, hogar, count(*) n_h
  from hijos_hogar
  group by 1,2,3               
), igual_cant as (
select n_hijos_hogar.*, a.n_h_act from personas j join n_hijos_hogar using (operativo, enc,hogar)
   left join n_hijos_actuales a on a.operativo=j.operativo and a.enc=j.enc and a.hogar=j.hogar and a.p0= j.p0 
where j.p4=1 and j.ti1=1 and n_h is not distinct from n_h_act
)
select h.operativo, h.enc, h.hogar,n_h, h.p0,p1, p2,h.p3a, annio_nac, annio_h, eder10_2b , eder10_2a 
from hijos_hogar h join igual_cant using (operativo, enc, hogar)
  left join hijos_actuales a on a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and a.orden_a= h.orden_h 
  where annio_nac is distinct from eder10_2b
order by 1,2,3,4
  
-- ver si esta validado m_selec del hogar SIII
--cant_pers vs cant_act
with n_hijos_act as (
select operativo, enc, hogar, p0, count(*)n_h_act
from eder2019_annios_hijos_calculada join annios_hijos using (operativo, enc, hogar, p0,hijo, edad_h)
where annio_h='2019' and eder10_7_comp =1 
group by 1,2,3,4
), n_conyuges_act as (
  select ac.operativo, ac.enc, ac.hogar, ac.p0, count(*)n_c_act 
    from eder2019_annios_conyuges_calculada ac 
    join annios_conyuges ac0 on ac.operativo=ac0.operativo and ac.enc=ac0.enc and ac.hogar=ac0.hogar and ac.p0=ac0.p0 and ac.conyuge=ac0.conyuge and ac.edad_c=ac0.edad_c
      and ac0.annio_c='2019'  and eder8_3_comp in (1,2,3,4,9) and eder8_6_comp=2
    group by 1,2,3,4
), n_annio_pers as(
  select ac0.operativo, ac0.enc, ac0.hogar, ac0.p0, 
    CASE when eder7_3_comp=1 then 1 else 0 end padre_convive,
    CASE when eder7_4_comp=1 then 1 else 0 end madre_convive,
    CASE when eder7_5_comp=1 then 1 else 0 end padrastre_convive,
    CASE when eder7_6_comp=1 then 1 else 0 end hermano_convive,
    CASE when eder7_7_comp=1 then 1 else 0 end otro_fam_convive,
    CASE when eder9_1_comp=1 then 1 else 0 end suegre_convive,
    CASE when eder9_2_comp=1 then 1 else 0 end hijastre_convive,
    CASE when eder9_3_comp=1 then 1 else 0 end otro_fam_poli_convive
    from eder2019_annios_personas_calculada ac 
    join annios_personas ac0 on ac.operativo=ac0.operativo and ac.enc=ac0.enc and ac.hogar=ac0.hogar and ac.p0=ac0.p0 and ac.edad=ac0.edad
      and ac0.annio='2019' 
)
select h.operativo, h.enc, h.hogar, h1.cant_pers,
   padre_convive+madre_convive+padrastre_convive+hermano_convive
   +otro_fam_convive+suegre_convive+hijastre_convive+otro_fam_poli_convive
   + coalesce(n_h_act,0)+ + coalesce(n_c_act,0) cant_actual
    ,padre_convive,madre_convive,padrastre_convive,hermano_convive,otro_fam_convive,
    suegre_convive,hijastre_convive,otro_fam_poli_convive,
    n_h_act, n_c_act
  from hogares h join eder2019_hogares_calculada h1 using (operativo, enc, hogar) 
    join n_annio_pers  ap on ap.operativo=h.operativo and ap.enc=h.enc and ap.hogar=h.hogar and ap.p0=1
    left join n_hijos_act hi on ap.operativo=hi.operativo and ap.enc=hi.enc and ap.hogar=hi.hogar and hi.p0=1
    left join n_conyuges_act c on ap.operativo=c.operativo and ap.enc=c.enc and ap.hogar=c.hogar and c.p0=1
  where h.m_selec=1  and (cant_pers-1) < (padre_convive+madre_convive+padrastre_convive+hermano_convive
   +otro_fam_convive+suegre_convive+hijastre_convive+otro_fam_poli_convive
   + coalesce(n_h_act,0)+ + coalesce(n_c_act,0))  
order by 1,2,3;

--select from personas join hogares using(operativo, enc, hogar where ti1=1  and  is not null and entrea=1 
--para todos menos elegido jefe
with n_hijos_act as (
select operativo, enc, hogar, p0, count(*)n_h_act
from eder2019_annios_hijos_calculada join annios_hijos using (operativo, enc, hogar, p0,hijo, edad_h)
where annio_h='2019' and eder10_7_comp =1 
group by 1,2,3,4
), n_conyuges_act as (
  select ac.operativo, ac.enc, ac.hogar, ac.p0, count(*)n_c_act 
    from eder2019_annios_conyuges_calculada ac 
    join annios_conyuges ac0 on ac.operativo=ac0.operativo and ac.enc=ac0.enc and ac.hogar=ac0.hogar and ac.p0=ac0.p0 and ac.conyuge=ac0.conyuge and ac.edad_c=ac0.edad_c
      and ac0.annio_c='2019'  and eder8_3_comp in (1,2,3,4,9) and eder8_6_comp=2
    group by 1,2,3,4
), n_annio_pers as(
  select ac0.operativo, ac0.enc, ac0.hogar, ac0.p0, 
    CASE when eder7_3_comp=1 then 1 else 0 end padre_convive,
    CASE when eder7_4_comp=1 then 1 else 0 end madre_convive,
    CASE when eder7_5_comp=1 then 1 else 0 end padrastre_convive,
    CASE when eder7_6_comp=1 then 1 else 0 end hermano_convive,
    CASE when eder7_7_comp=1 then 1 else 0 end otro_fam_convive,
    CASE when eder9_1_comp=1 then 1 else 0 end suegre_convive,
    CASE when eder9_2_comp=1 then 1 else 0 end hijastre_convive,
    CASE when eder9_3_comp=1 then 1 else 0 end otro_fam_poli_convive
    from eder2019_annios_personas_calculada ac 
    join annios_personas ac0 on ac.operativo=ac0.operativo and ac.enc=ac0.enc and ac.hogar=ac0.hogar and ac.p0=ac0.p0 and ac.edad=ac0.edad
      and ac0.annio='2019' 
)
select h.operativo, h.enc, h.hogar, e.p4 p4_ele, h1.cant_pers,
   padre_convive+madre_convive+padrastre_convive+hermano_convive
   +otro_fam_convive+suegre_convive+hijastre_convive+otro_fam_poli_convive
   + coalesce(n_h_act,0)+ + coalesce(n_c_act,0) cant_actual
    ,padre_convive,madre_convive,padrastre_convive,hermano_convive,otro_fam_convive,
    suegre_convive,hijastre_convive,otro_fam_poli_convive,
    n_h_act, n_c_act
  from hogares h join eder2019_hogares_calculada h1 using (operativo, enc, hogar) 
    join n_annio_pers  ap on ap.operativo=h.operativo and ap.enc=h.enc and ap.hogar=h.hogar --and ap.p0=1
    left join n_hijos_act hi on ap.operativo=hi.operativo and ap.enc=hi.enc and ap.hogar=hi.hogar-- and hi.p0=1
    left join n_conyuges_act c on ap.operativo=c.operativo and ap.enc=c.enc and ap.hogar=c.hogar--and c.p0=1
    join personas  e on e.operativo=h.operativo and e.enc=h.enc and e.hogar=h.hogar and e.ti1=1 and e.p4>1
  where h.m_selec>1  and (cant_pers-1) < (padre_convive+madre_convive+padrastre_convive+hermano_convive
   +otro_fam_convive+suegre_convive+hijastre_convive+otro_fam_poli_convive
   + coalesce(n_h_act,0)+ + coalesce(n_c_act,0)) 
 order by 1,2,3 ;


with pers as (
select e.p4 p4_ele, p.*
    from personas e join personas p using (operativo, enc, hogar)
    where e.ti1=1
) , n_annio_pers as(
  select ac0.operativo, ac0.enc, ac0.hogar, ac0.p0, 
    CASE when eder7_3_comp=1 then 1 else 0 end padre_convive,
    CASE when eder7_4_comp=1 then 1 else 0 end madre_convive,
    CASE when eder7_5_comp=1 then 1 else 0 end padrastre_convive,
    CASE when eder7_6_comp=1 then 1 else 0 end hermano_convive,
    CASE when eder7_7_comp=1 then 1 else 0 end otro_fam_convive,
    CASE when eder9_1_comp=1 then 1 else 0 end suegre_convive,
    CASE when eder9_2_comp=1 then 1 else 0 end hijastre_convive,
    CASE when eder9_3_comp=1 then 1 else 0 end otro_fam_poli_convive
    from eder2019_annios_personas_calculada ac 
    join annios_personas ac0 on ac.operativo=ac0.operativo and ac.enc=ac0.enc and ac.hogar=ac0.hogar and ac.p0=ac0.p0 and ac.edad=ac0.edad
      and ac0.annio='2019' 
)
/*
select p4_ele, p.operativo, p.enc, p.hogar, p.p0, p.p1, p.p2, p.p4, ap.*
  from pers p left join n_annio_pers ap on ap.operativo=p.operativo and ap.enc=p.enc and ap.hogar=p.hogar
  where p4_ele=1 and p4=7 and p2=2 and (madre_convive is not distinct from 1 or  suegre_convive is not distinct from 1) is not true
order by p.operativo, p.enc, p.hogar, p.p0;  
--jefe no informa madre/suegra en retro
1	"eder2019"	"425401"	1	3	"Ilda Orfelia"	2	7	"eder2019"	"425401"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"770408"	1	3	"Cristina"	2	7	"eder2019"	"770408"	1	1	1	0	0	0	0	0	0	0 
*/
/*
select p4_ele, p.operativo, p.enc, p.hogar, p.p0,  p.p1, p.p2, p.p4, ap.*
  from pers p left join n_annio_pers ap on ap.operativo=p.operativo and ap.enc=p.enc and ap.hogar=p.hogar
  where p4_ele=1 and p4=7 and p2=1 and (padre_convive is not distinct from 1 or  suegre_convive is not distinct from 1) is not true
order by p.operativo, p.enc, p.hogar, p.p0; 
--0 casos
*/
/*
--otro familiar no registrados en retro
select p4_ele, p.operativo, p.enc, p.hogar, p.p0,  p.p1, p.p2, p.p4, ap.*
  from pers p left join n_annio_pers ap on ap.operativo=p.operativo and ap.enc=p.enc and ap.hogar=p.hogar
  where p4_ele=1 and p4 in (6,10,11,12)  and (otro_fam_convive is not distinct from 1 ) is not true
order by p.operativo, p.enc, p.hogar, p.p0 ; 
1	"eder2019"	"401104"	1	4	"julio"	1	12	"eder2019"	"401104"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"402906"	1	5	"Caetano"	1	6	"eder2019"	"402906"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"405308"	1	2	"Agus"	1	6	"eder2019"	"405308"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"406204"	1	2	"Fernando "	1	10	"eder2019"	"406204"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"406204"	1	3	"Rocio"	2	10	"eder2019"	"406204"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"409410"	1	6	"Santiago"	1	6	"eder2019"	"409410"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"409410"	1	7	"Tiziano"	1	6	"eder2019"	"409410"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"416404"	1	4	"Micaela"	2	6	"eder2019"	"416404"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"416907"	1	5	"Emily"	2	6	"eder2019"	"416907"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"417806"	1	3	"Antonela"	2	10	"eder2019"	"417806"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"418008"	1	3	"Ivan"	1	6	"eder2019"	"418008"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"418508"	1	3	"Tiago"	1	6	"eder2019"	"418508"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"421611"	1	7	"Nayla"	2	6	"eder2019"	"421611"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"422402"	1	3	"Kiara"	2	6	"eder2019"	"422402"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"422509"	1	3	"Niño"	1	6	"eder2019"	"422509"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"422509"	1	4	"Niña"	2	6	"eder2019"	"422509"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"423302"	1	3	"Stefani"	2	6	"eder2019"	"423302"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"423302"	1	4	"Aleli"	2	6	"eder2019"	"423302"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"425508"	1	3	"Ivan"	1	6	"eder2019"	"425508"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"425508"	1	4	"Agustin"	1	6	"eder2019"	"425508"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"425508"	1	5	"Juan Ignacio"	1	6	"eder2019"	"425508"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"425608"	1	4	"Hannah"	2	6	"eder2019"	"425608"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"426403"	1	4	"Emma"	2	6	"eder2019"	"426403"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"426704"	1	4	"victor"	1	11	"eder2019"	"426704"	1	1	0	0	0	0	0	1	0	0
1	"eder2019"	"428009"	1	4	"Ñieto1"	1	6	"eder2019"	"428009"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"428009"	1	5	"Ñieto2"	1	6	"eder2019"	"428009"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"431304"	1	6	"Delfina"	2	10	"eder2019"	"431304"	1	1	0	0	0	0	0	1	0	1
1	"eder2019"	"431304"	1	7	"Antonella"	2	10	"eder2019"	"431304"	1	1	0	0	0	0	0	1	0	1
1	"eder2019"	"431304"	1	10	"Mateo."	1	10	"eder2019"	"431304"	1	1	0	0	0	0	0	1	0	1
1	"eder2019"	"433403"	1	2	"Irene "	2	6	"eder2019"	"433403"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"433709"	1	3	"Pablo"	1	6	"eder2019"	"433709"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"434610"	1	3	"Dilan"	1	6	"eder2019"	"434610"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"770010"	1	5	"Ñieto"	1	6	"eder2019"	"770010"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"770110"	1	6	"Bastian"	1	6	"eder2019"	"770110"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"770205"	1	5	"Victoria"	2	6	"eder2019"	"770205"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"770404"	1	7	"Lucia"	2	6	"eder2019"	"770404"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"770507"	1	5	"Zoe "	2	6	"eder2019"	"770507"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"770507"	1	6	"Tiziana "	2	6	"eder2019"	"770507"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"770507"	1	7	"Ámbar"	2	6	"eder2019"	"770507"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"770606"	1	4	"Franklin (juniors)"	1	6	"eder2019"	"770606"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"770704"	1	5	"Barbi"	2	6	"eder2019"	"770704"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"770704"	1	6	"Julieta"	2	6	"eder2019"	"770704"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"771006"	1	4	"Brandon"	1	6	"eder2019"	"771006"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"771006"	1	5	"Maxi"	1	6	"eder2019"	"771006"	1	1	0	0	0	0	0	0	0	0
1	"eder2019"	"771006"	1	6	"Luciano"	1	6	"eder2019"	"771006"	1	1	0	0	0	0	0	0	0	0
*/
/*
--ningun hermano  registrados en retro
select p4_ele, p.operativo, p.enc, p.hogar, p.p0,  p.p1, p.p2, p.p4, ap.*
  from pers p left join n_annio_pers ap on ap.operativo=p.operativo and ap.enc=p.enc and ap.hogar=p.hogar
  where p4_ele=1 and p4 =8  and (hermano_convive is not distinct from 1 ) is not true
order by p.operativo, p.enc, p.hogar, p.p0 ; 
--1	"eder2019"	"429009"	1	2	"heriberto"	1	8	"eder2019"	"429009"	1	1	0	0	0	0	0	0	0	0
*/
/*
--hijastre  registrados en retro
select p4_ele, p.operativo, p.enc, p.hogar, p.p0,  p.p1, p.p2, p.p4, ap.*
  from pers p left join n_annio_pers ap on ap.operativo=p.operativo and ap.enc=p.enc and ap.hogar=p.hogar
  where p4_ele=1 and p4 =4  and (hijastre_convive is not distinct from 1 ) is not true
order by p.operativo, p.enc, p.hogar, p.p0 ; 
--1	"eder2019"	"770001"	1	5	"Cristian"	1	4	"eder2019"	"770001"	1	1	0	0	0	0	0	0	0	0
*/
/*
--familiar politico  registrados en retro
select p4_ele, p.operativo, p.enc, p.hogar, p.p0,  p.p1, p.p2, p.p4, ap.*
  from pers p left join n_annio_pers ap on ap.operativo=p.operativo and ap.enc=p.enc and ap.hogar=p.hogar
  where p4_ele=1 and p4 in (9)  and (otro_fam_poli_convive is not distinct from 1 ) is not true
order by p.operativo, p.enc, p.hogar, p.p0 ; 
--1	"eder2019"	"422103"	1	2	"gonzalo"	1	9	"eder2019"	"422103"	1	1	0	0	0	0	0	0	0	0
*/

--jefe desde retro a personas





/*
select p4,count(*) from personas
--where ti1=1
group by 1
order by count(*) desc
*/
/*
select p4_ele, p4, count(*)
from pers
group by 1,2
order by count(*) desc,1,2;
1	1	942
1	3	903
1	2	527
2	3	294
2	1	232
2	2	232
1	6	55
3	3	44
1	7	40
3	1	36
1	4	27
1	8	23
3	2	21
3	6	20
2	4	19
1	5	13
1	10	9
1	14	8
2	6	8
8	8	7
4	6	6
8	1	5
1	9	4
14	14	4
1	12	3
2	7	3
14	1	3
2	5	2
2	12	2
2	14	2
3	5	2
4	1	2
4	2	2
4	4	2
8	10	2
1	-9	1
1	11	1
2	11	1
3	8	1
4	3	1
8	3	1
8	7	1
9	1	1
9	7	1
9	8	1
9	9	1
9	10	1
10	1	1
10	10	1
*/

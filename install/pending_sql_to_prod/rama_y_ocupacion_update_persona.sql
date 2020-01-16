set search_path = eder;
set role to eder2019_owner;

-- prueba select
/*select p.ti1, p.enc, p.p0, p.p1,p.rama_padre,p.ocu_padre,p.rama_madre,p.ocu_madre, pa.enc,pa.p0,pa.p1,pa.rama_padre,pa.ocu_padre,pa.rama_madre,pa.ocu_madre 
from personas p JOIN personas_aux pa on (p.enc=pa.enc and p.ti1=1)
where 
     pa.rama_padre is not null or
        pa.ocu_padre is not null or
        pa.rama_madre is not null or
        pa.ocu_madre is not null
order by p.enc;*/
-- limpieza de campos
/*
update personas 
set 
rama_padre = null, 
ocu_padre =  null,
rama_madre = null, 
ocu_madre = null;
*/

update personas p
set 
   rama_padre = pa.rama_padre, 
   ocu_padre =  pa.ocu_padre,
   rama_madre = pa.rama_madre, 
   ocu_madre = pa.ocu_madre
from personas_aux pa 
where 
 	p.enc=pa.enc and p.ti1=1 and
     (pa.rama_padre is not null or
        pa.ocu_padre is not null or
        pa.rama_madre is not null or
        pa.ocu_madre is not null)

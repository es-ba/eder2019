set search_path = eder;
set role to eder2019_owner;

-- prueba select
/*
select 
    p.ti1, p.p1,
    ap.enc,ap.p0,ap.edad,ap.rama,ap.ocu,  apa.enc,apa.p0,apa.edad,apa.rama,apa.ocu
from 
    annios_personas_aux apa
    JOIN annios_personas ap using (enc, edad) -- este desaparece en el update 
    JOIN personas p using (enc) 
where 
     p.ti1=1 and 
     (apa.rama is not null or
        apa.ocu is not null or
        apa.rama is not null or
        apa.ocu is not null)
order by ap.enc, ap.edad;
*/

/*
--chequeos de casos a revisar (mas de una persona con retro)
with aux_con_cod as (
	select enc, p0, count(edad) from annios_personas_aux apa
where (apa.rama is not null or apa.ocu is not null)
group by enc, p0)

select enc, count(p0) 
from aux_con_cod
group by enc
having count(p0)>1
*/

update annios_personas ap
set 
    rama = apa.rama, 
    ocu =  apa.ocu
from annios_personas_aux apa JOIN personas p using (enc)
where 
     ap.enc=apa.enc and ap.edad=apa.edad and 
     p.ti1=1 and (apa.rama is not null or apa.ocu is not null)


/*
update annios_personas 
set rama = null, ocu =  null
*/
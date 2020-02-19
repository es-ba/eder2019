set search_path=eder, dbo, comun;

-- interrupcion sin inicio
--10_7
select h.operativo, h.enc, h.hogar, h.p0, h.hijo, h.edad_h, h.annio_h, h.eder10_7, a.eder10_7, 'eder10_7' columna 
from annios_hijos h 
     left join annios_hijos a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0 and a.hijo=h.hijo and a.edad_h <h.edad_h and a.eder10_7=1
where h.eder10_7 =0 -- and h.enc='771011' and h.hijo=10 and 
and a.enc is null and h.edad_h>0
order by   h.operativo, h.enc, h.hogar, h.p0, h.hijo, h.edad_h desc ;
"eder2019"	"403607"	1	1	2	2012	34	0								
"eder2019"	"407203"	1	1	2	1984	36	0								
"eder2019"	"411609"	1	1	4	2009	39	0								
"eder2019"	"417403"	1	1	1	2016	48	0								
"eder2019"	"771001"	1	1	3	2017	35	0								
"eder2019"	"771011"	1	1	10	2009	57	0

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder12_1a, a.eder12_1a, 'eder12_1a' columna
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder12_1a>=1
where h.eder12_1a =0 and h.edad>0 -- and h.enc='771011' and h.hijo=10 and 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder12_1b, a.eder12_1b, 'eder12_1b' columna
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder12_1b>=1
where h.eder12_1b =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder12_1c, a.eder12_1c, 'eder12_1c' columna
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder12_1c>=1
where h.eder12_1c =0  and h.edad>0  
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder12_1d, a.eder12_1d, 'eder12_1d' columna
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder12_1d>=1
where h.eder12_1d =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder12_1e, a.eder12_1e, 'eder12_1e' columna
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder12_1e>=1
where h.eder12_1e =0 and h.edad>0  
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder12_1f, a.eder12_1f, 'eder12_1f' columna
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder12_1f>=1
where h.eder12_1f =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder12_4, a.eder12_4, 'eder12_4' columna
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder12_4>=1
where h.eder12_4 =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select count(*)
from annios_personas where eder12_4=0

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder7_3, a.eder7_3, 'eder7_3' columna
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder7_3=1
where h.eder7_3 =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select eder7_3,* from annios_personas where enc='402602'
and edad<

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder7_4, a.eder7_4, 'eder7_4' columna, a.edad
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder7_4=1
where h.eder7_4 =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder7_5, a.eder7_5, 'eder7_5' columna, a.edad
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder7_5=1
where h.eder7_5 =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder7_6, a.eder7_6, 'eder7_6' columna, a.edad
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder7_6=1
where h.eder7_6 =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder7_7, a.eder7_7, 'eder7_7' columna, a.edad
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder7_7=1
where h.eder7_7 =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder6_2a, a.eder6_2a, 'eder6_2a' columna, a.edad
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder6_2a>0
where h.eder6_2a =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder6_2b, a.eder6_2b, 'eder6_2b' columna, a.edad
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder6_2b>0
where h.eder6_2b =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder6_2c, a.eder6_2c, 'eder6_2c' columna, a.edad
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder6_2c>0
where h.eder6_2c =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder6_2d, a.eder6_2d, 'eder6_2d' columna, a.edad
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder6_2d>0
where h.eder6_2d =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder6_2e, a.eder6_2e, 'eder6_2e' columna, a.edad
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder6_2e>0
where h.eder6_2e =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder6_3, a.eder6_3, 'eder6_3' columna, a.edad
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder6_3>0
where h.eder6_3 =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select eder5_2,count(*) 
from annios_personas --where enc='402602'
group by 1

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder5_2, a.eder5_2, 'eder5_2' columna, a.edad
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder5_2>0
where h.eder5_2 =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;
select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder5_2, a.eder5_2, 'eder5_2' columna, a.edad
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder5_2>0
where h.eder5_2 =2 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ; 

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder4_2, a.eder4_2, 'eder4_2' columna, a.edad
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder4_2>0
where h.eder4_2 =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;

select h.operativo, h.enc, h.hogar, h.p0, h.edad, h.eder3_2, a.eder3_2, 'eder3_2' columna, a.edad
from annios_personas h 
     left join annios_personas a on  a.operativo=h.operativo and a.enc=h.enc and a.hogar=h.hogar and
                a.p0=h.p0  and a.edad <h.edad and a.eder3_2>0
where h.eder3_2 =0 and h.edad>0 
and a.enc is null
order by   h.operativo, h.enc, h.hogar, h.p0, h.edad desc ;
select eder3_2,count(*) 
from annios_personas --where enc='402602'
group by 1;
select eder2_3,count(*) 
from annios_personas --where enc='402602'
group by 1;


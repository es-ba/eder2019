-- Limpiezas para el issue https://gitlab.com/codenautas/eder2019/issues/39

set search_path = eder;
set role to eder2019_owner;

-- se limpia para cada anomalía
--En annios_personas se está agregando el año 2020, al visualizar la retro. ej. enc 405209
delete from annios_personas
 where annio =2020;
delete from annios_hijos
 where annio_h =2020;
delete from annios_conyuges
 where annio_c =2020;

-- Años duplicados en annios_personas (podríamos agregar UK)
select p3b,a.*
 from annios_personas a join personas p on (p.operativo= a.operativo and p.enc=a.enc and p.hogar=a.hogar and p.p0=a.p0 )
 where p.operativo='eder2019'
   and edad > p3b+1
 order by 1,2,3,4,5,6 ;

select operativo, enc, hogar, p0, annio, count(*) from annios_personas 
    group by 1,2,3,4,5 
    having count(*)>1

-- delete para casos con muchos años extras en las 3 tablas de años, cuidado de no borrar todos los 2019s 
delete
 from annios_x a
 where operativo='eder2019' and enc ='x' and hogar=x and p0=x
   and edad_x>(select p3b+1 from personas p where p.operativo= a.operativo and p.enc=a.enc and p.hogar=a.hogar and p.p0=a.p0 and p.ti1=1);

-- los casos con 2019 duplicado limpiarlos a mano por grilla en las 3 tablas de años


--falta sentencia para borrar los duplicados 2019!!!
-- en realidad las personas que cumplían después de la fecha de realización del operativo, al momento de la encuesta estaban transitando la edad 
-- que estaban por cumplir, por eso está el registro
/*select *  
 from annios_personas a
 where operativo='eder2019'
   and edad>(select p3b from personas p where p.operativo= a.operativo and p.enc=a.enc and p.hogar=a.hogar and p.p0=a.p0 and p.ti1=1);
*/
set search_path= eder, comun;

--eder7_4_dis
--casilleros reemplazar opcion 0 pro 2 , de eder7_4_dis
select * from casilleros where tipoc='O' and id_casillero= '7_4_dis/0' and padre= '7_4_dis' and casillero='0'; 
--eder2019|7_4_dis/0|7_4_dis|O|0|2|No|||||||||||||||||

select * from casilleros
where id_casillero ilike '7%' and id_casillero ~'dis/' 
order by 1,2,3; 
 
update casilleros
set casillero='2' where operativo='eder2019' and casillero='0' and id_casillero='7_4_dis/0' and tipoc='O' ;

select count(*) --10 casos
  from personas
  where eder7_4_dis=0;
update personas
  set eder7_4_dis=2
  where eder7_4_dis=0;
update variables_opciones 
   set opcion=2
   where variable='eder7_4_dis' and opcion=0;

--tuve que borrar cookies para ve el cambio en pantallas de ingreso

-- modificar consistencias forigen_dato19, forigen_dato20
update consistencias set postcondicion ='eder7_4_dis=2'
  where consistencia in ('forigen_dato19', 'forigen_dato20') and post_condicion='eder7_4_dis=0';
  

-----------------------------------------------------------------
---eder2_esp por eder10_6_esp

select * from casilleros 
where var_name='eder2_esp';
--eder2019|2_esp|10_6/2|P|2_esp|1||numero|4||||||true||-|||eder2_esp||||

update casilleros
set var_name='eder10_6_esp'
where operativo='eder2019' and id_casillero='2_esp' and var_name='eder2_esp';
select * from casilleros 
where casillero='2_esp';

update variables 
  set variable='eder10_6_esp'
  where variable='eder2_esp';
  --sin opciones;

select count(*) --46
from hijos where informado(eder2_esp);
  
alter table eder.hijos
rename column eder2_esp to eder10_6_esp;

select replace(precondicion, 'eder2_esp', 'eder10_6_esp')  ,* from consistencias
where precondicion ilike '%eder2_esp%';
update consistencias
  set precondicion=replace(precondicion, 'eder2_esp', 'eder10_6_esp') 
  where precondicion ilike '%eder2_esp%';

select * from consistencias
where postcodicion ilike '%eder2_esp%';
update consistencias
  set postcondicion=replace(postcondicion, 'eder2_esp', 'eder10_6_esp') 
  where postcondicion ilike '%eder2_esp%';
  
--modificar hijos.ts  

select * from variables
where clase='calculada'
and (filtro ilike '%eder2_esp%' or expresion ilike '%eder2_esp%');
--0
select * from variables_opciones
where (expresion_condicion ilike '%eder2_esp%' or expresion_valor ilike '%eder2_esp%');
--0



set search_path = eder;
set role to eder2019_owner;

-- seteo hacia atrás de estado asignado a las enc que estan asignadas

UPDATE tem SET estado = e.estado
FROM estados e 
WHERE tem.estado is null AND carga_persona is not null AND carga_rol is not null AND enc not like '90%' 
  AND (tem.carga_rol=e.rol AND e.tipo_estado='asignado')  
  
/*
select e.estado, *
FROM tem join estados e ON (tem.carga_rol=e.rol AND e.tipo_estado='asignado')
--WHERE tem.estado like '%asignado' AND carga_persona is not null AND carga_rol is not null AND enc not like '90%' 
--WHERE tem.estado is null AND carga_persona is not null AND carga_rol is not null AND enc not like '90%' 
order by carga_rol, dispositivo, carga_fecha
*/
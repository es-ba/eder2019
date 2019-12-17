--opciones de variables no estan cargadas aun en variables_ociones
-query opciones
select vv.tipovar, v.var_name,v.casillero, o.* , tabla_datos
from casilleros o join casilleros v on o.padre=(case when v.tipoc='OM' then v.padre||'/'||v.casillero else v.casillero end) and v.var_name is not null and o.tipoc='O'
     join variables vv on vv.operativo=v.operativo and v.var_name= variable -- tabla_datos ??? es lo que quiero determinar

--carga de variables_opciones
insert into variables_opciones (operativo, tabla_datos, variable, opcion, nombre, orden) values
  select vv.operativo, vv.tabla_datos, vv.variable, o.casillero, o.nombre, o.orden
    from casilleros o join casilleros v on o.padre=(case when v.tipoc='OM' then v.padre||'/'||v.casillero else v.casillero end) and v.var_name is not null and o.tipoc='O'
     join variables vv on vv.operativo=v.operativo and v.var_name= variable -- tabla_datos ??? es lo que quiero determinar
    order by vv.operativo, vv.tabla_datos, vv.variable, o.orden

--control de opciones
----
select 'entrea' var_revisada, h.entrea var_opci_invalida, h.* from hogares h 
  where  entrea is distinct from -9 and entrea is distinct from -1  and not exists (select opcion from variables_opciones where operativo= h.operativo and h.entrea=opcion and tabla_datos='hogares' and variable='entrea')
union 
select 'f1_f1_1' var_revisada, f1_f1_1 var_opci_invalida, h.* from hogares h 
  where  f1_f1_1 not in ( -9,-1)  and not exists (select opcion from variables_opciones where operativo= h.operativo and h.f1_f1_1=opcion and tabla_datos='hogares' and variable='f1_f1_1')
union
select 'f1_f1_2' var_revisada, h.f1_f1_2 var_opci_invalida, h.* from hogares h 
  where  f1_f1_2 not in ( -9,-1)  and not exists (select opcion from variables_opciones where operativo= h.operativo and h.f1_f1_2=opcion and tabla_datos='hogares' and variable='f1_f1_2')
union 
select 'f1_f1_3' var_revisada, f1_f1_3 var_opci_invalida, h.* from hogares h 
  where  f1_f1_3 not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.f1_f1_3=opcion and tabla_datos='hogares' and variable='f1_f1_3')
union 
select 'razon' var_revisada, razon var_opci_invalida, h.* from hogares h 
  where  razon not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.razon=opcion and tabla_datos='hogares' and variable='razon')
union 
select 'v1' var_revisada, v1 var_opci_invalida, h.* from hogares h 
  where  v1 not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.v1=opcion and tabla_datos='hogares' and variable='v1')
union 
select 'razon_1' var_revisada, razon_1 var_opci_invalida, h.* from hogares h 
  where  razon_1 not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.razon_1=opcion and tabla_datos='hogares' and variable='razon_1')
union 
select 'razon_2' var_revisada, razon_2 var_opci_invalida, h.* from hogares h 
  where  razon_2 not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.razon_2=opcion and tabla_datos='hogares' and variable='razon_2')
union 
select 'razon_3' var_revisada, razon_3 var_opci_invalida, h.* from hogares h 
  where  razon_3 not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.razon_3=opcion and tabla_datos='hogares' and variable='razon_3')
union 
select 'razon_4' var_revisada, razon_4 var_opci_invalida, h.* from hogares h 
  where  razon_4 not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.razon_4=opcion and tabla_datos='hogares' and variable='razon_4')
union 
select 'razon_5' var_revisada, razon_5 var_opci_invalida, h.* from hogares h 
  where  razon_5 not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.razon_5=opcion and tabla_datos='hogares' and variable='razon_5')
union 
select 'razon_6' var_revisada, razon_6 var_opci_invalida, h.* from hogares h 
  where  razon_6 not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.razon_6=opcion and tabla_datos='hogares' and variable='razon_6')
union 
select 'razon_7' var_revisada, razon_7 var_opci_invalida, h.* from hogares h 
  where  razon_7 not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.razon_7=opcion and tabla_datos='hogares' and variable='razon_7')
union 
select 'razon_8' var_revisada, razon_8 var_opci_invalida, h.* from hogares h 
  where  razon_8 not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.razon_8=opcion and tabla_datos='hogares' and variable='razon_8')
union 
select 'razon_9' var_revisada, razon_9 var_opci_invalida, h.* from hogares h 
  where  razon_9 not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.razon_9=opcion and tabla_datos='hogares' and variable='razon_9')
--razon_9 1 en general casos con norespuesta del seleccionado o casos que procesamiento determinó considerar como norespondente 

select * from hogares join tem using (operativo, enc)
where entrea is null;

select distinct variable from variables_opciones
where tabla_datos='conyuges';
--"eder8_3c","eder8_6pie"
select 'eder8_3c' var_revisada, h.eder8_3c var_opci_invalida, h.* from conyuges h 
  where  eder8_3c  not in ( -9,-1) and eder8_3c is distinct from -1  and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder8_3c=opcion and tabla_datos='conyuges' and variable='eder8_3c')
union 
select 'eder8_6pie' var_revisada, eder8_6pie var_opci_invalida, h.* from conyuges h 
  where  eder8_6pie not in ( -9,-1)  and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder8_6pie=opcion and tabla_datos='conyuges' and variable='eder8_6pie')

select distinct variable from variables_opciones
where tabla_datos='hijos';
"eder10_6"
"eder10_5"
"eder10_4"
"eder10_3"
select 'eder10_6' var_revisada, h.eder10_6 var_opci_invalida, h.* from hijos h 
  where  eder10_6  not in ( -9,-1) and eder10_6 is distinct from -1  and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder10_6=opcion and tabla_datos='hijos' and variable='eder10_6')
union 
select 'eder10_5' var_revisada, eder10_5 var_opci_invalida, h.* from hijos h 
  where  eder10_5 not in ( -9,-1)  and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder10_5=opcion and tabla_datos='hijos' and variable='eder10_5')
union
select 'eder10_4' var_revisada, h.eder10_4 var_opci_invalida, h.* from hijos h 
  where  eder10_4  not in ( -9,-1) and eder10_4 is distinct from -1  and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder10_4=opcion and tabla_datos='hijos' and variable='eder10_4')
union 
select 'eder10_3' var_revisada, eder10_3 var_opci_invalida, h.* from hijos h 
  where  eder10_3 not in ( -9,-1)  and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder10_3=opcion and tabla_datos='hijos' and variable='eder10_3')

select distinct variable from variables_opciones
where tabla_datos='annios_conyuges';
--"eder8_6","eder8_3"
select 'eder8_6' var_revisada, h.eder8_6 var_opci_invalida, h.* from annios_conyuges h 
  where  eder8_6  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder8_6=opcion and tabla_datos='annios_conyuges' and variable='eder8_6')
union 
select 'eder8_3' var_revisada, eder8_3 var_opci_invalida, h.* from annios_conyuges h 
  where  eder8_3 not in ( -9,-1)  and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder8_3=opcion and tabla_datos='annios_conyuges' and variable='eder8_3')

select distinct variable from variables_opciones
where tabla_datos='annios_hijos';
--"eder10_7"
select 'eder10_7' var_revisada, h.eder10_7 var_opci_invalida, h.* from annios_hijos h 
  where  eder10_7  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder10_7=opcion and tabla_datos='annios_hijos' and variable='eder10_7')

select * from variables
where tabla_datos='personas' and clase='interna'
select distinct variables.variable, variables.orden from variables_opciones join variables using (operativo,tabla_datos, variable)
where variables.tabla_datos='personas'
order by variables.orden;
select 'p2' var_revisada, h.p2 var_opci_invalida, h.* from personas h    where  p2  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.p2=opcion and tabla_datos='personas' and variable='p2') UNION
select 'seleccion' var_revisada, h.seleccion var_opci_invalida, h.* from personas h    where  seleccion  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.seleccion=opcion and tabla_datos='personas' and variable='seleccion') UNION
select 'p4' var_revisada, h.p4 var_opci_invalida, h.* from personas h    where  p4  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.p4=opcion and tabla_datos='personas' and variable='p4') UNION
select 'e2' var_revisada, h.e2 var_opci_invalida, h.* from personas h    where  e2  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.e2=opcion and tabla_datos='personas' and variable='e2') UNION
select 'e6a' var_revisada, h.e6a var_opci_invalida, h.* from personas h    where  e6a  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.e6a=opcion and tabla_datos='personas' and variable='e6a') UNION
select 'e12a' var_revisada, h.e12a var_opci_invalida, h.* from personas h    where  e12a  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.e12a=opcion and tabla_datos='personas' and variable='e12a') UNION
select 'e13' var_revisada, h.e13 var_opci_invalida, h.* from personas h    where  e13  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.e13=opcion and tabla_datos='personas' and variable='e13') UNION
select 'e16a' var_revisada, h.e16a var_opci_invalida, h.* from personas h    where  e16a  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.e16a=opcion and tabla_datos='personas' and variable='e16a') UNION
select 'ti1' var_revisada, h.ti1 var_opci_invalida, h.* from personas h    where  ti1  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.ti1=opcion and tabla_datos='personas' and variable='ti1') UNION
select 'ti6' var_revisada, h.ti6 var_opci_invalida, h.* from personas h    where  ti6  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.ti6=opcion and tabla_datos='personas' and variable='ti6') UNION
select 'eder1_1mes' var_revisada, h.eder1_1mes var_opci_invalida, h.* from personas h    where  eder1_1mes  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder1_1mes=opcion and tabla_datos='personas' and variable='eder1_1mes') UNION
select 'eder13_0' var_revisada, h.eder13_0 var_opci_invalida, h.* from personas h    where  eder13_0  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder13_0=opcion and tabla_datos='personas' and variable='eder13_0') UNION
select 'eder13_1' var_revisada, h.eder13_1 var_opci_invalida, h.* from personas h    where  eder13_1  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder13_1=opcion and tabla_datos='personas' and variable='eder13_1') UNION
select 'eder13_3' var_revisada, h.eder13_3 var_opci_invalida, h.* from personas h    where  eder13_3  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder13_3=opcion and tabla_datos='personas' and variable='eder13_3') UNION
select 'eder13_4' var_revisada, h.eder13_4 var_opci_invalida, h.* from personas h    where  eder13_4  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder13_4=opcion and tabla_datos='personas' and variable='eder13_4') UNION
select 'eder13_6' var_revisada, h.eder13_6 var_opci_invalida, h.* from personas h    where  eder13_6  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder13_6=opcion and tabla_datos='personas' and variable='eder13_6') UNION
select 'eder13_9' var_revisada, h.eder13_9 var_opci_invalida, h.* from personas h    where  eder13_9  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder13_9=opcion and tabla_datos='personas' and variable='eder13_9') UNION
select 'eder14_0' var_revisada, h.eder14_0 var_opci_invalida, h.* from personas h    where  eder14_0  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder14_0=opcion and tabla_datos='personas' and variable='eder14_0') UNION
select 'eder14_1' var_revisada, h.eder14_1 var_opci_invalida, h.* from personas h    where  eder14_1  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder14_1=opcion and tabla_datos='personas' and variable='eder14_1') UNION
select 'eder14_3' var_revisada, h.eder14_3 var_opci_invalida, h.* from personas h    where  eder14_3  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder14_3=opcion and tabla_datos='personas' and variable='eder14_3') UNION
select 'eder14_4' var_revisada, h.eder14_4 var_opci_invalida, h.* from personas h    where  eder14_4  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder14_4=opcion and tabla_datos='personas' and variable='eder14_4') UNION
select 'eder14_6' var_revisada, h.eder14_6 var_opci_invalida, h.* from personas h    where  eder14_6  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder14_6=opcion and tabla_datos='personas' and variable='eder14_6') UNION
select 'eder14_9' var_revisada, h.eder14_9 var_opci_invalida, h.* from personas h    where  eder14_9  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder14_9=opcion and tabla_datos='personas' and variable='eder14_9') UNION
select 'eder16' var_revisada, h.eder16 var_opci_invalida, h.* from personas h    where  eder16  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder16=opcion and tabla_datos='personas' and variable='eder16') UNION
select 'eder2_1' var_revisada, h.eder2_1 var_opci_invalida, h.* from personas h    where  eder2_1  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder2_1=opcion and tabla_datos='personas' and variable='eder2_1') UNION
select 'eder2_2' var_revisada, h.eder2_2 var_opci_invalida, h.* from personas h    where  eder2_2  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder2_2=opcion and tabla_datos='personas' and variable='eder2_2') UNION
select 'eder3_1' var_revisada, h.eder3_1 var_opci_invalida, h.* from personas h    where  eder3_1  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder3_1=opcion and tabla_datos='personas' and variable='eder3_1') UNION
select 'eder4_1' var_revisada, h.eder4_1 var_opci_invalida, h.* from personas h    where  eder4_1  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder4_1=opcion and tabla_datos='personas' and variable='eder4_1') UNION
select 'eder4_4' var_revisada, h.eder4_4 var_opci_invalida, h.* from personas h    where  eder4_4  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder4_4=opcion and tabla_datos='personas' and variable='eder4_4') UNION
select 'eder4_5' var_revisada, h.eder4_5 var_opci_invalida, h.* from personas h    where  eder4_5  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder4_5=opcion and tabla_datos='personas' and variable='eder4_5') UNION
select 'eder5_1' var_revisada, h.eder5_1 var_opci_invalida, h.* from personas h    where  eder5_1  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder5_1=opcion and tabla_datos='personas' and variable='eder5_1') UNION
select 'eder6_1' var_revisada, h.eder6_1 var_opci_invalida, h.* from personas h    where  eder6_1  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder6_1=opcion and tabla_datos='personas' and variable='eder6_1') UNION
select 'eder6_2a_dis' var_revisada, h.eder6_2a_dis var_opci_invalida, h.* from personas h    where  eder6_2a_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder6_2a_dis=opcion and tabla_datos='personas' and variable='eder6_2a_dis') UNION
select 'eder6_2b_dis' var_revisada, h.eder6_2b_dis var_opci_invalida, h.* from personas h    where  eder6_2b_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder6_2b_dis=opcion and tabla_datos='personas' and variable='eder6_2b_dis') UNION
select 'eder6_2c_dis' var_revisada, h.eder6_2c_dis var_opci_invalida, h.* from personas h    where  eder6_2c_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder6_2c_dis=opcion and tabla_datos='personas' and variable='eder6_2c_dis') UNION
select 'eder6_2d_dis' var_revisada, h.eder6_2d_dis var_opci_invalida, h.* from personas h    where  eder6_2d_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder6_2d_dis=opcion and tabla_datos='personas' and variable='eder6_2d_dis') UNION
select 'eder6_2e_dis' var_revisada, h.eder6_2e_dis var_opci_invalida, h.* from personas h    where  eder6_2e_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder6_2e_dis=opcion and tabla_datos='personas' and variable='eder6_2e_dis') UNION
select 'eder7_1' var_revisada, h.eder7_1 var_opci_invalida, h.* from personas h    where  eder7_1  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder7_1=opcion and tabla_datos='personas' and variable='eder7_1') UNION
select 'eder7_2' var_revisada, h.eder7_2 var_opci_invalida, h.* from personas h    where  eder7_2  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder7_2=opcion and tabla_datos='personas' and variable='eder7_2') UNION
select 'eder7_3_dis' var_revisada, h.eder7_3_dis var_opci_invalida, h.* from personas h    where  eder7_3_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder7_3_dis=opcion and tabla_datos='personas' and variable='eder7_3_dis') UNION
select 'eder7_4_dis' var_revisada, h.eder7_4_dis var_opci_invalida, h.* from personas h    where  eder7_4_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder7_4_dis=opcion and tabla_datos='personas' and variable='eder7_4_dis') UNION
select 'eder7_5_dis' var_revisada, h.eder7_5_dis var_opci_invalida, h.* from personas h    where  eder7_5_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder7_5_dis=opcion and tabla_datos='personas' and variable='eder7_5_dis') UNION
select 'eder7_6_dis' var_revisada, h.eder7_6_dis var_opci_invalida, h.* from personas h    where  eder7_6_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder7_6_dis=opcion and tabla_datos='personas' and variable='eder7_6_dis') UNION
select 'eder7_7_dis' var_revisada, h.eder7_7_dis var_opci_invalida, h.* from personas h    where  eder7_7_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder7_7_dis=opcion and tabla_datos='personas' and variable='eder7_7_dis') UNION
select 'eder9_1_dis' var_revisada, h.eder9_1_dis var_opci_invalida, h.* from personas h    where  eder9_1_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder9_1_dis=opcion and tabla_datos='personas' and variable='eder9_1_dis') UNION
select 'eder9_2_dis' var_revisada, h.eder9_2_dis var_opci_invalida, h.* from personas h    where  eder9_2_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder9_2_dis=opcion and tabla_datos='personas' and variable='eder9_2_dis') UNION
select 'eder9_3_dis' var_revisada, h.eder9_3_dis var_opci_invalida, h.* from personas h    where  eder9_3_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder9_3_dis=opcion and tabla_datos='personas' and variable='eder9_3_dis') UNION
select 'eder11_1' var_revisada, h.eder11_1 var_opci_invalida, h.* from personas h    where  eder11_1  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder11_1=opcion and tabla_datos='personas' and variable='eder11_1') UNION
select 'eder12_1a_dis' var_revisada, h.eder12_1a_dis var_opci_invalida, h.* from personas h    where  eder12_1a_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder12_1a_dis=opcion and tabla_datos='personas' and variable='eder12_1a_dis') UNION
select 'eder12_1b_dis' var_revisada, h.eder12_1b_dis var_opci_invalida, h.* from personas h    where  eder12_1b_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder12_1b_dis=opcion and tabla_datos='personas' and variable='eder12_1b_dis') UNION
select 'eder12_1c_dis' var_revisada, h.eder12_1c_dis var_opci_invalida, h.* from personas h    where  eder12_1c_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder12_1c_dis=opcion and tabla_datos='personas' and variable='eder12_1c_dis') UNION
select 'eder12_1d_dis' var_revisada, h.eder12_1d_dis var_opci_invalida, h.* from personas h    where  eder12_1d_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder12_1d_dis=opcion and tabla_datos='personas' and variable='eder12_1d_dis') UNION
select 'eder12_1e_dis' var_revisada, h.eder12_1e_dis var_opci_invalida, h.* from personas h    where  eder12_1e_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder12_1e_dis=opcion and tabla_datos='personas' and variable='eder12_1e_dis') UNION
select 'eder12_1f_dis' var_revisada, h.eder12_1f_dis var_opci_invalida, h.* from personas h    where  eder12_1f_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder12_1f_dis=opcion and tabla_datos='personas' and variable='eder12_1f_dis') UNION
select 'eder12_3_dis' var_revisada, h.eder12_3_dis var_opci_invalida, h.* from personas h    where  eder12_3_dis  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder12_3_dis=opcion and tabla_datos='personas' and variable='eder12_3_dis') 

select distinct variables.variable, variables.orden from variables_opciones join variables using (operativo,tabla_datos, variable)
where variables.tabla_datos='annios_personas'
order by variables.orden;
select 'eder2_3' var_revisada, h.eder2_3 var_opci_invalida, h.* from annios_personas h    where  eder2_3  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder2_3=opcion and tabla_datos='annios_personas' and variable='eder2_3') UNION
select 'eder3_2' var_revisada, h.eder3_2 var_opci_invalida, h.* from annios_personas h    where  eder3_2  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder3_2=opcion and tabla_datos='annios_personas' and variable='eder3_2') UNION
select 'eder3_3' var_revisada, h.eder3_3 var_opci_invalida, h.* from annios_personas h    where  eder3_3  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder3_3=opcion and tabla_datos='annios_personas' and variable='eder3_3') UNION
select 'eder3_4' var_revisada, h.eder3_4 var_opci_invalida, h.* from annios_personas h    where  eder3_4  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder3_4=opcion and tabla_datos='annios_personas' and variable='eder3_4') UNION
select 'eder3_5' var_revisada, h.eder3_5 var_opci_invalida, h.* from annios_personas h    where  eder3_5  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder3_5=opcion and tabla_datos='annios_personas' and variable='eder3_5') UNION
select 'eder3_6' var_revisada, h.eder3_6 var_opci_invalida, h.* from annios_personas h    where  eder3_6  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder3_6=opcion and tabla_datos='annios_personas' and variable='eder3_6') UNION
select 'eder3_7' var_revisada, h.eder3_7 var_opci_invalida, h.* from annios_personas h    where  eder3_7  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder3_7=opcion and tabla_datos='annios_personas' and variable='eder3_7') UNION
select 'eder4_2' var_revisada, h.eder4_2 var_opci_invalida, h.* from annios_personas h    where  eder4_2  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder4_2=opcion and tabla_datos='annios_personas' and variable='eder4_2') UNION
select 'eder4_3' var_revisada, h.eder4_3 var_opci_invalida, h.* from annios_personas h    where  eder4_3  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder4_3=opcion and tabla_datos='annios_personas' and variable='eder4_3') UNION
select 'eder5_2' var_revisada, h.eder5_2 var_opci_invalida, h.* from annios_personas h    where  eder5_2  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder5_2=opcion and tabla_datos='annios_personas' and variable='eder5_2') UNION
select 'eder5_6' var_revisada, h.eder5_6 var_opci_invalida, h.* from annios_personas h    where  eder5_6  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder5_6=opcion and tabla_datos='annios_personas' and variable='eder5_6') UNION
select 'eder5_7' var_revisada, h.eder5_7 var_opci_invalida, h.* from annios_personas h    where  eder5_7  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder5_7=opcion and tabla_datos='annios_personas' and variable='eder5_7') UNION
select 'eder5_8' var_revisada, h.eder5_8 var_opci_invalida, h.* from annios_personas h    where  eder5_8  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder5_8=opcion and tabla_datos='annios_personas' and variable='eder5_8') UNION
select 'eder5_9' var_revisada, h.eder5_9 var_opci_invalida, h.* from annios_personas h    where  eder5_9  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder5_9=opcion and tabla_datos='annios_personas' and variable='eder5_9') UNION
select 'eder5_10' var_revisada, h.eder5_10 var_opci_invalida, h.* from annios_personas h    where  eder5_10  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder5_10=opcion and tabla_datos='annios_personas' and variable='eder5_10') UNION
select 'eder6_2a' var_revisada, h.eder6_2a var_opci_invalida, h.* from annios_personas h    where  eder6_2a  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder6_2a=opcion and tabla_datos='annios_personas' and variable='eder6_2a') UNION
select 'eder6_2b' var_revisada, h.eder6_2b var_opci_invalida, h.* from annios_personas h    where  eder6_2b  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder6_2b=opcion and tabla_datos='annios_personas' and variable='eder6_2b') UNION
select 'eder6_2c' var_revisada, h.eder6_2c var_opci_invalida, h.* from annios_personas h    where  eder6_2c  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder6_2c=opcion and tabla_datos='annios_personas' and variable='eder6_2c') UNION
select 'eder6_2d' var_revisada, h.eder6_2d var_opci_invalida, h.* from annios_personas h    where  eder6_2d  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder6_2d=opcion and tabla_datos='annios_personas' and variable='eder6_2d') UNION
select 'eder6_2e' var_revisada, h.eder6_2e var_opci_invalida, h.* from annios_personas h    where  eder6_2e  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder6_2e=opcion and tabla_datos='annios_personas' and variable='eder6_2e') UNION
select 'eder6_3' var_revisada, h.eder6_3 var_opci_invalida, h.* from annios_personas h    where  eder6_3  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder6_3=opcion and tabla_datos='annios_personas' and variable='eder6_3') UNION
select 'eder7_3' var_revisada, h.eder7_3 var_opci_invalida, h.* from annios_personas h    where  eder7_3  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder7_3=opcion and tabla_datos='annios_personas' and variable='eder7_3') UNION
select 'eder7_4' var_revisada, h.eder7_4 var_opci_invalida, h.* from annios_personas h    where  eder7_4  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder7_4=opcion and tabla_datos='annios_personas' and variable='eder7_4') UNION
select 'eder7_5' var_revisada, h.eder7_5 var_opci_invalida, h.* from annios_personas h    where  eder7_5  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder7_5=opcion and tabla_datos='annios_personas' and variable='eder7_5') UNION
select 'eder7_6' var_revisada, h.eder7_6 var_opci_invalida, h.* from annios_personas h    where  eder7_6  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder7_6=opcion and tabla_datos='annios_personas' and variable='eder7_6') UNION
select 'eder7_7' var_revisada, h.eder7_7 var_opci_invalida, h.* from annios_personas h    where  eder7_7  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder7_7=opcion and tabla_datos='annios_personas' and variable='eder7_7') UNION
select 'eder9_1' var_revisada, h.eder9_1 var_opci_invalida, h.* from annios_personas h    where  eder9_1  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder9_1=opcion and tabla_datos='annios_personas' and variable='eder9_1') UNION
select 'eder9_2' var_revisada, h.eder9_2 var_opci_invalida, h.* from annios_personas h    where  eder9_2  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder9_2=opcion and tabla_datos='annios_personas' and variable='eder9_2') UNION
select 'eder9_3' var_revisada, h.eder9_3 var_opci_invalida, h.* from annios_personas h    where  eder9_3  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder9_3=opcion and tabla_datos='annios_personas' and variable='eder9_3') UNION
select 'eder11_3' var_revisada, h.eder11_3 var_opci_invalida, h.* from annios_personas h    where  eder11_3  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder11_3=opcion and tabla_datos='annios_personas' and variable='eder11_3') UNION
select 'eder12_1a' var_revisada, h.eder12_1a var_opci_invalida, h.* from annios_personas h    where  eder12_1a  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder12_1a=opcion and tabla_datos='annios_personas' and variable='eder12_1a') UNION
select 'eder12_1b' var_revisada, h.eder12_1b var_opci_invalida, h.* from annios_personas h    where  eder12_1b  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder12_1b=opcion and tabla_datos='annios_personas' and variable='eder12_1b') UNION
select 'eder12_1c' var_revisada, h.eder12_1c var_opci_invalida, h.* from annios_personas h    where  eder12_1c  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder12_1c=opcion and tabla_datos='annios_personas' and variable='eder12_1c') UNION
select 'eder12_1d' var_revisada, h.eder12_1d var_opci_invalida, h.* from annios_personas h    where  eder12_1d  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder12_1d=opcion and tabla_datos='annios_personas' and variable='eder12_1d') UNION
select 'eder12_1e' var_revisada, h.eder12_1e var_opci_invalida, h.* from annios_personas h    where  eder12_1e  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder12_1e=opcion and tabla_datos='annios_personas' and variable='eder12_1e') UNION
select 'eder12_1f' var_revisada, h.eder12_1f var_opci_invalida, h.* from annios_personas h    where  eder12_1f  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder12_1f=opcion and tabla_datos='annios_personas' and variable='eder12_1f') UNION
select 'eder12_4' var_revisada, h.eder12_4 var_opci_invalida, h.* from annios_personas h    where  eder12_4  not in ( -9,-1) and not exists (select opcion from variables_opciones where operativo= h.operativo and h.eder12_4=opcion and tabla_datos='annios_personas' and variable='eder12_4') ;

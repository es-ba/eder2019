set search_path = eder;
set role to eder2019_owner;

-- seteo hacia atrás de estado asignado a las enc que estan asignadas

--select * from tem 
UPDATE tem set estado='enc_disponible'
where estado is null AND carga_persona is null AND carga_rol is null AND carga_fecha is null AND rea is null;
-- 1658 actualizadas

UPDATE tem set estado='enc_disponible'
where estado is null AND enc like '9%'
-- 28 actualizadas

-- encuestas a revisar  
-- 436305 y 406609
UPDATE tem set estado='a_revisar'
where estado is null AND enc in ('436305', '406609'); ---- ver cuales son los casos especiales con rea is not null
-- 2 actualizadas 

--select * from his.changes 
--where cha_table = 'tem' AND cha_new_pk->>'enc' = '436305'
--order by cha_when

-- #######################

-- constraint no nulos de estado 
alter table "tem" alter column "estado" set not null;
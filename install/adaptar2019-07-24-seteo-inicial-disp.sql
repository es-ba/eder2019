set search_path = eder;
set role to eder2019_owner;

-- encuestas raras 
-- 436305 y 406609
UPDATE tem set estado='??????????????_disponible'
where estado is null AND enc in ('436305', '406609'); ---- ver cuales son los casos especiales con rea is not null

--select * from his.changes 
--where cha_table = 'tem' AND cha_new_pk->>'enc' = '436305'
--order by cha_when

--select * from tem 
UPDATE tem set estado='enc_disponible'
where estado is null;



-- constraint no nulos de estado 
alter table "tem" alter column "estado" set not null;
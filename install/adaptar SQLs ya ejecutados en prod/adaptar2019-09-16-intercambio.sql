set search_path = eder;

-- se intercambia campo enc de las encuestas 402703 y 402706, usando como nro de enc pivot el nro ficticio 654321

update tem 
set enc = '654321'
where enc = '402703';

update tem 
set enc = '402703'
where enc = '402706';

update tem 
set enc = '402706'
where enc = '654321';


update hogares
set id_caso = '654321h1'
where id_caso = '402703h1' and enc = '402706';

update hogares
set id_caso = '402703h1'
where id_caso = '402706h1' and enc = '402703';

update hogares
set id_caso = '402706h1'
where id_caso = '654321h1' and enc = '402706'
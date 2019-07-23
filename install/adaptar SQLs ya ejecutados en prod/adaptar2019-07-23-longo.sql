set search_path = eder;
set role to eder2019_owner;
-- Setear en estado descargado todas las encuestas de longo perdidas
-- LONGO personal 22
--select 'rec_descargado', tem.* from tem
UPDATE tem SET estado = 'rec_descargado', dispositivo=null
where carga_persona = 22 AND dispositivo = 'cargada' AND carga_fecha = '2019-07-05' AND carga_rol = 'recuperador'

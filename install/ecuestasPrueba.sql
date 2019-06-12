set search_path=eder;
set role to eder2019_owner;

--Algunas encuastas ficticias para prueba, comienzan con 9
insert into eder.tem (
SELECT operativo, (enc::integer-400000+900000)::text as enc, cant_hogares, 900+(substr(enc,2,3)::integer) as lote, null as semana, null as carga_rol, null as carga_persona, null as carga_fecha, 
       dispositivo, estado, cohorte, sexo, zona, periodicidad, participacion, 
       reserva, areaup, rotacion_etoi, rotacion_eah, trimestre, procedencia, 
       tipoviviendaparticular, sel_etoi_villa, marco, codpos, area, 
       comuna, dominio, estrato_ing, fraccion, radio, manzana, clado, 
       id_marco, ccodigo, cnombre, nrocatastral, piso, cuerpo, departamento, 
       habitacion, barrio, obs
  FROM eder.tem
  where enc >= '400101' and enc <= '4026110' )

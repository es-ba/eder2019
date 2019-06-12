--Algunas encuastas ficticias para prueba, comienzan con 9
insert into eder.tem (
SELECT operativo, (id_caso::integer-400000+900000)::text as id_caso, 900+(substr(id_caso,2,3)::integer) as lote, null as semana, null as carga_rol, null as carga_persona, null as carga_fecha, 
       dispositivo, estado, cohorte, sexo, zona, periodicidad, participacion, 
       reserva, areaup, rotacion_etoi, rotacion_eah, trimestre, procedencia, 
       tipoviviendaparticular, sel_etoi_villa, marco, codpos, area, 
       comuna, dominio, estrato_ing, fraccion, radio, manzana, clado, 
       id_marco, ccodigo, cnombre, nrocatastral, piso, cuerpo, departamento, 
       habitacion, barrio, obs
  FROM eder.tem
  where id_caso >= '400101' and id_caso <= '4026110' )

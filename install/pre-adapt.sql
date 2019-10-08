-- TODO: solucionar redundancia en el manejo de Tablas de datos/relaciones/unidad de analisis/array en server-app.ts
-- TODO: esto se debería hacer recorriendo las UAs, quizá tomando el campo "padre" como "consistir_en"
select sql2tabla_datos('eder', 'tem', 'eder2019');
select sql2tabla_datos('eder', 'hogares', 'eder2019');
select sql2tabla_datos('eder', 'personas', 'eder2019');
select sql2tabla_datos('eder', 'conyuges', 'eder2019');
select sql2tabla_datos('eder', 'hijos', 'eder2019');
select sql2tabla_datos('eder', 'visitas_hogar', 'eder2019');
select sql2tabla_datos('eder', 'visitas_personas', 'eder2019');
select sql2tabla_datos('eder', 'annios_personas', 'eder2019');
select sql2tabla_datos('eder', 'annios_conyuges', 'eder2019');
select sql2tabla_datos('eder', 'annios_hijos', 'eder2019');

select sql2complete_varcal('annios_personas', 'eder2019');
select sql2complete_varcal('annios_conyuges', 'eder2019');
select sql2complete_varcal('annios_hijos', 'eder2019');

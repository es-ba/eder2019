set search_path = eder;
set role to eder2019_owner;

INSERT INTO estados(estado, orden, nombre, editable, rol) VALUES
('a_revisar', 100 ,'debería ser disponible pero es un caso raro', false, 'supervisor');


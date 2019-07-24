set search_path = eder;
set role to eder2019_owner;

INSERT INTO tipos_estados(tipo_estado)
VALUES ('disponible');

INSERT INTO estados(estado, orden, nombre, editable, rol, tipo_estado) VALUES
('enc_disponible', 21 ,'disponible para asignar a encuestador', false, 'encuestador', 'disponible'),
('rec_disponible', 31 ,'disponible para asignar a recuperador', false, 'recuperador', 'disponible'),
('sup_disponible', 41 ,'disponible para asignar a supervisor', false, 'supervisor', 'disponible');


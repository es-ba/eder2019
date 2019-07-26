set search_path = eder;
set role to eder2019_owner;

-- borro constraints nulos de campos de la tem para villas

ALTER TABLE tem ALTER COLUMN radio DROP NOT NULL;
ALTER TABLE tem ALTER COLUMN fraccion DROP NOT NULL;
ALTER TABLE tem ALTER COLUMN clado DROP NOT NULL;
ALTER TABLE tem ALTER COLUMN id_marco DROP NOT NULL;
ALTER TABLE tem ALTER COLUMN ccodigo DROP NOT NULL;
ALTER TABLE tem ALTER COLUMN nrocatastral DROP NOT NULL;

ALTER TABLE tem ALTER COLUMN manzana TYPE text;
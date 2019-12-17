set search_path = eder;
set role to eder2019_owner;

-- adds first_td y last_td columns to consistencia table
ALTER TABLE consistencias 
    add column first_td text,
    add column last_td text;


ALTER TABLE tem
    add column consistido timestamp;
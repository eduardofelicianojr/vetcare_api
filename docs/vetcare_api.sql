CREATE DATABASE vetcare_api;

CREATE USER 'avaliacao_fullstack'@'localhost'
IDENTIFIED BY 'avaliacao_fullstack';

GRANT ALL PRIVILEGES ON vetcare_api.*
TO 'avaliacao_fullstack'@'localhost';

FLUSH PRIVILEGES;
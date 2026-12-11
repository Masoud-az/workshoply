#!/usr/bin/env bash
set -Eeuo pipefail
psql -X -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<'SQL'
\getenv migration_password MIGRATION_PASSWORD
\getenv app_password APP_PASSWORD
CREATE ROLE workshop_migrator LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE PASSWORD :'migration_password';
CREATE ROLE workshop_app LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE PASSWORD :'app_password';
ALTER DATABASE workshoply OWNER TO workshop_migrator;
REVOKE ALL ON DATABASE workshoply FROM PUBLIC;
GRANT CONNECT ON DATABASE workshoply TO workshop_migrator, workshop_app;
REVOKE CREATE ON SCHEMA public FROM PUBLIC;
ALTER ROLE workshop_app SET statement_timeout = '5s';
SQL
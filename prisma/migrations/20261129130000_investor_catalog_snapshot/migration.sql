BEGIN;

-- Server-only storage. Do not add investor_private to the Data API schemas.
CREATE SCHEMA "investor_private";
REVOKE ALL PRIVILEGES ON SCHEMA "investor_private" FROM PUBLIC;

CREATE TABLE "investor_private"."catalog_snapshot" (
  "singleton" BOOLEAN PRIMARY KEY DEFAULT TRUE CHECK ("singleton" IS TRUE),
  "revision" BIGINT NOT NULL DEFAULT 0 CHECK ("revision" >= 0),
  "payload" JSONB,
  CONSTRAINT "investor_catalog_revision_payload_check" CHECK (
    ("revision" = 0 AND "payload" IS NULL)
    OR ("revision" > 0 AND "payload" IS NOT NULL AND pg_catalog.jsonb_typeof("payload") = 'array')
  )
);
ALTER TABLE "investor_private"."catalog_snapshot" ENABLE ROW LEVEL SECURITY;
REVOKE ALL PRIVILEGES ON TABLE "investor_private"."catalog_snapshot" FROM PUBLIC;

-- These are Supabase Data API roles; vanilla/local Postgres need not define them.
DO $revoke_roles$
DECLARE api_role text;
BEGIN
  FOREACH api_role IN ARRAY ARRAY['anon', 'authenticated', 'service_role'] LOOP
    IF EXISTS (SELECT 1 FROM pg_catalog.pg_roles WHERE rolname = api_role) THEN
      EXECUTE pg_catalog.format('REVOKE ALL PRIVILEGES ON SCHEMA "investor_private" FROM %I', api_role);
      EXECUTE pg_catalog.format('REVOKE ALL PRIVILEGES ON TABLE "investor_private"."catalog_snapshot" FROM %I', api_role);
    END IF;
  END LOOP;
END
$revoke_roles$;

-- Explicit uninitialized sentinel; an approved empty catalog is revision >= 1 with [].
INSERT INTO "investor_private"."catalog_snapshot" ("singleton", "revision", "payload") VALUES (TRUE, 0, NULL);

COMMIT;

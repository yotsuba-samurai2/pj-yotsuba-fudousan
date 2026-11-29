-- Deploy this additive Prisma migration before the new app. It does not change
-- any current invitation, create members, or grant Data API read/write access.
BEGIN;
ALTER TABLE "investor_access_log"
  ADD COLUMN "property_id" TEXT,
  DROP CONSTRAINT "investor_access_log_event_check",
  ADD CONSTRAINT "investor_access_log_event_check" CHECK ("event" IN ('sign_in','page_view','item_view','folder_open','document_open')),
  ADD CONSTRAINT "investor_access_property_check" CHECK (
    ("event" = 'item_view' AND "property_id" IS NOT NULL AND "property_id" ~ '^[A-Za-z0-9_-]{6,80}$') OR
    ("event" <> 'item_view' AND "property_id" IS NULL)
  );
CREATE INDEX "investor_access_page_idx" ON "investor_access_log" ("occurred_at" DESC, "id" DESC);
CREATE INDEX "investor_access_property_idx" ON "investor_access_log" ("property_id", "occurred_at" DESC) WHERE "property_id" IS NOT NULL;
CREATE TABLE "investor_invite_controls" (
  "member_id" TEXT PRIMARY KEY CHECK ("member_id" ~ '^[A-Za-z0-9_-]{6,80}$'),
  "revision" TEXT NOT NULL CHECK ("revision" ~ '^[a-f0-9]{64}$'),
  "omit_activity" BOOLEAN NOT NULL DEFAULT FALSE,
  "confirmed_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "revoked_at" TIMESTAMPTZ
);
ALTER TABLE "investor_invite_controls" ENABLE ROW LEVEL SECURITY;
-- No browser roles need privileges. In particular, RLS does not govern TRUNCATE.
REVOKE ALL ON TABLE "investor_invite_controls", "investor_access_log" FROM PUBLIC;
DO $$
DECLARE r text;
BEGIN
  FOREACH r IN ARRAY ARRAY['anon','authenticated','service_role'] LOOP
    IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = r) THEN
      EXECUTE format('REVOKE ALL ON TABLE investor_invite_controls, investor_access_log FROM %I', r);
    END IF;
  END LOOP;
END $$;
COMMIT;

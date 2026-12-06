-- Owner-only annex operations. Public/member settings and old invitations are untouched.
CREATE TABLE investor_private.premium_calendar_link (
  member_digest text NOT NULL CHECK (member_digest ~ '^[a-f0-9]{64}$'),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254),
  token_digest text UNIQUE NOT NULL CHECK (token_digest ~ '^[a-f0-9]{64}$'),
  item_ids uuid[] NOT NULL CHECK (cardinality(item_ids) BETWEEN 1 AND 25),
  starts_at timestamptz NOT NULL,
  expires_at timestamptz NOT NULL CHECK (expires_at > starts_at),
  issued_at timestamptz NOT NULL DEFAULT now(),
  revoked_at timestamptz,
  PRIMARY KEY (member_digest, starts_at)
);
CREATE TABLE investor_private.premium_annex_audit (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  member_digest text NOT NULL CHECK (member_digest ~ '^[a-f0-9]{64}$'),
  event text NOT NULL CHECK (event IN ('page_view','item_view')),
  item_id uuid,
  occurred_at timestamptz NOT NULL DEFAULT now(),
  CHECK ((event='item_view')=(item_id IS NOT NULL))
);
CREATE INDEX premium_annex_audit_date ON investor_private.premium_annex_audit(occurred_at DESC,id DESC);
CREATE INDEX premium_annex_audit_member ON investor_private.premium_annex_audit(member_digest,occurred_at DESC);
ALTER TABLE investor_private.premium_calendar_link ENABLE ROW LEVEL SECURITY;
ALTER TABLE investor_private.premium_annex_audit ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON investor_private.premium_calendar_link,investor_private.premium_annex_audit FROM PUBLIC,anon,authenticated,service_role;
REVOKE ALL ON SEQUENCE investor_private.premium_annex_audit_id_seq FROM PUBLIC,anon,authenticated,service_role;

-- Lower the eligible price without modifying existing listing or access rows.
ALTER TABLE investor_private.premium_item
  DROP CONSTRAINT premium_item_price_jpy_check,
  ADD CONSTRAINT premium_item_price_jpy_check CHECK (price_jpy >= 3000000000);

-- A verified photo already stored in the private Main bucket can be served
-- through the Annex, without making it available from the Main member portal.
CREATE TABLE investor_private.premium_photo_ref (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  item_id uuid NOT NULL REFERENCES investor_private.premium_item(id) ON DELETE CASCADE,
  title text NOT NULL CHECK(length(title) BETWEEN 1 AND 160),
  storage_key text NOT NULL CHECK(storage_key ~ '^member-gallery/[A-Za-z0-9_-]{1,100}[.](jpg|jpeg|png|webp)$'),
  UNIQUE(item_id,storage_key)
);
ALTER TABLE investor_private.premium_photo_ref ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON investor_private.premium_photo_ref FROM PUBLIC,anon,authenticated,service_role;

ALTER TABLE investor_private.premium_item
  ADD COLUMN owner_only boolean NOT NULL DEFAULT false,
  ADD COLUMN main_source_id text UNIQUE CHECK(main_source_id ~ '^[A-Za-z0-9_-]{6,80}$'),
  ADD COLUMN main_source_snapshot jsonb CHECK(jsonb_typeof(main_source_snapshot)='object');

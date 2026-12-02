-- Deliberately private, unrelated to ordinary club membership. No real listings in git.
CREATE TABLE investor_private.premium_item (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  price_jpy bigint NOT NULL CHECK (price_jpy >= 5500000000),
  content jsonb NOT NULL CHECK (jsonb_typeof(content) = 'object' AND content ? 'ja'),
  published boolean NOT NULL DEFAULT false
);
CREATE TABLE investor_private.premium_grant (
  viewer_hash text NOT NULL CHECK (viewer_hash ~ '^[0-9a-f]{64}$'),
  item_id uuid NOT NULL REFERENCES investor_private.premium_item(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL, revoked_at timestamptz, granted_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (viewer_hash,item_id)
);
CREATE TABLE investor_private.premium_asset (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), item_id uuid NOT NULL REFERENCES investor_private.premium_item(id) ON DELETE CASCADE,
  title text NOT NULL CHECK (length(title) BETWEEN 1 AND 160),
  mime text NOT NULL CHECK (mime IN ('image/jpeg','image/png','image/webp','application/pdf')),
  body bytea NOT NULL CHECK (octet_length(body) BETWEEN 1 AND 3145728)
);
CREATE INDEX premium_asset_item_idx ON investor_private.premium_asset(item_id);
CREATE TABLE investor_private.premium_challenge (
  token_hash text PRIMARY KEY CHECK (token_hash ~ '^[0-9a-f]{64}$'),
  viewer_hash text NOT NULL CHECK (viewer_hash ~ '^[0-9a-f]{64}$'),
  device_hash text NOT NULL CHECK (device_hash ~ '^[0-9a-f]{64}$'),
  expires_at timestamptz NOT NULL
);
CREATE INDEX premium_challenge_expiry ON investor_private.premium_challenge(expires_at);
CREATE TABLE investor_private.premium_session (
  token_hash text PRIMARY KEY CHECK (token_hash ~ '^[0-9a-f]{64}$'),
  viewer_hash text NOT NULL CHECK (viewer_hash ~ '^[0-9a-f]{64}$'), expires_at timestamptz NOT NULL
);
CREATE INDEX premium_session_expiry ON investor_private.premium_session(expires_at);
CREATE TABLE investor_private.premium_throttle (
  key_hash text PRIMARY KEY, since timestamptz NOT NULL, hits integer NOT NULL CHECK(hits BETWEEN 1 AND 501)
);
ALTER TABLE investor_private.premium_item ENABLE ROW LEVEL SECURITY;
ALTER TABLE investor_private.premium_grant ENABLE ROW LEVEL SECURITY;
ALTER TABLE investor_private.premium_asset ENABLE ROW LEVEL SECURITY;
ALTER TABLE investor_private.premium_challenge ENABLE ROW LEVEL SECURITY;
ALTER TABLE investor_private.premium_session ENABLE ROW LEVEL SECURITY;
ALTER TABLE investor_private.premium_throttle ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON investor_private.premium_item, investor_private.premium_grant, investor_private.premium_asset, investor_private.premium_challenge, investor_private.premium_session, investor_private.premium_throttle FROM PUBLIC, anon, authenticated, service_role;

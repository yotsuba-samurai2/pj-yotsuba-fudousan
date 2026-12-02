-- The ordinary catalog and session cookie stay unchanged.
CREATE TABLE investor_private.premium_link (
  member_digest text PRIMARY KEY CHECK (member_digest ~ '^[0-9a-f]{64}$'),
  token_digest text UNIQUE NOT NULL CHECK (token_digest ~ '^[0-9a-f]{64}$'),
  item_ids uuid[] NOT NULL CHECK (cardinality(item_ids) BETWEEN 1 AND 25),
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz
);
ALTER TABLE investor_private.premium_link ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON investor_private.premium_link FROM PUBLIC, anon, authenticated, service_role;

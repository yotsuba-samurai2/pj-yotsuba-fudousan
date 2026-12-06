-- Run only after the Annex code and private tables have been deployed and verified.
-- Set both psql arguments explicitly. No URLs or personal information are stored here.
-- Example: psql -v ON_ERROR_STOP=1 -v expected_revision=123 -v expected_count=6 -f this-file
BEGIN;
CREATE TEMP TABLE annex_expected(revision bigint, n integer) ON COMMIT DROP;
INSERT INTO annex_expected VALUES(:expected_revision,:expected_count);
SELECT s.revision FROM investor_private.catalog_snapshot s, annex_expected e
WHERE s.singleton AND s.revision=e.revision FOR UPDATE OF s;

CREATE TEMP TABLE annex_move ON COMMIT DROP AS
SELECT p AS item, (p->>'priceYen')::bigint AS price,
  ((p ? 'audience') OR (p->>'requiresNameUp' IS NOT DISTINCT FROM 'true')
   OR (p->>'requiresNda' IS NOT DISTINCT FROM 'true')) AS owner_only
FROM investor_private.catalog_snapshot s CROSS JOIN LATERAL jsonb_array_elements(s.payload) p
JOIN annex_expected e ON e.revision=s.revision
WHERE s.singleton AND p->>'approvedForQr'='true'
  AND COALESCE(p->>'closed','false')='false'
  AND CASE WHEN p->>'priceYen' ~ '^[0-9]{1,13}$' THEN (p->>'priceYen')::numeric >= 3000000000 ELSE false END;

DO $$
BEGIN
  IF (SELECT n FROM annex_expected)<=0 OR (SELECT count(*) FROM annex_move)<>(SELECT n FROM annex_expected)
     OR EXISTS(SELECT 1 FROM annex_move WHERE owner_only AND (NOT item ? 'audience' OR
        NOT (item->'audience' <@ '["owner-portal-primary","owner-portal-secondary","owner-portal-tertiary"]'::jsonb)))
     OR EXISTS(SELECT 1 FROM annex_move WHERE item->>'showExactPrice'='false' AND NOT item ? 'priceDisplay')
  THEN RAISE EXCEPTION 'Annex migration did not match the reviewed scope'; END IF;
END $$;
INSERT INTO investor_private.premium_item(price_jpy,content,published,owner_only,main_source_id,main_source_snapshot)
SELECT m.price,
  (SELECT jsonb_object_agg(l, jsonb_build_object('title',m.item->'title'->>l,'summary',m.item->'summary'->>l,'detail','')
     || CASE WHEN m.item->'priceDisplay'->>l IS NOT NULL
      THEN jsonb_build_object('priceLabel',m.item->'priceDisplay'->>l) ELSE '{}'::jsonb END)
   FROM unnest(ARRAY['ja','en','zh','zh-tw']) l),
  true,m.owner_only,m.item->>'id',m.item
FROM annex_move m;

INSERT INTO investor_private.premium_photo_ref(item_id,title,storage_key)
SELECT DISTINCT p.id,'Property photo',a->>'storageKey'
FROM annex_move m JOIN investor_private.premium_item p ON p.main_source_id=m.item->>'id'
CROSS JOIN LATERAL jsonb_array_elements(coalesce(m.item->'photos','[]'::jsonb)) a
WHERE a->>'approved'='true' AND a->>'redactionChecked'='true' AND COALESCE(a->>'kind','photo') IN ('photo','cg');

UPDATE investor_private.catalog_snapshot s
SET payload=(SELECT COALESCE(jsonb_agg(p ORDER BY ord),'[]'::jsonb)
 FROM jsonb_array_elements(s.payload) WITH ORDINALITY arr(p,ord)
 WHERE NOT EXISTS (SELECT 1 FROM annex_move m WHERE m.item->>'id'=p->>'id')),
 revision=s.revision+1
WHERE s.singleton AND s.revision=(SELECT revision FROM annex_expected);
SELECT count(*) AS properties_moved, count(*) FILTER(WHERE owner_only) AS owner_only FROM annex_move;
COMMIT;

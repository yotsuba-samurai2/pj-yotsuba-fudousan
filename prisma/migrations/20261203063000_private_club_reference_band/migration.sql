-- Keep fixed-price catalog records unchanged; allow one named, non-numeric reference band.
ALTER TABLE investor_private.premium_item
 ADD COLUMN price_band text,
 ALTER COLUMN price_jpy DROP NOT NULL,
 ADD CONSTRAINT premium_item_price_kind CHECK (
    (price_jpy IS NOT NULL AND price_band IS NULL) OR
    (price_jpy IS NULL AND price_band IS NOT DISTINCT FROM 'upper_two_hundred_oku')
 );

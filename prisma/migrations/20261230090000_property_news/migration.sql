-- Record only genuine transitions. No historical price change is inferred.
ALTER TABLE "properties" ADD COLUMN "news_published_at" TIMESTAMPTZ, ADD COLUMN "price_changed_at" TIMESTAMPTZ;
CREATE FUNCTION property_news_timestamps() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    NEW.news_published_at := CASE WHEN NEW.status = 'published' THEN clock_timestamp() ELSE NULL END;
    NEW.price_changed_at := NULL;
  ELSIF NEW.status <> 'published' THEN
    NEW.news_published_at := NULL;
    NEW.price_changed_at := NULL;
  ELSIF OLD.status <> 'published' THEN
    NEW.news_published_at := clock_timestamp();
    NEW.price_changed_at := NULL;
  ELSE
    NEW.news_published_at := OLD.news_published_at;
    NEW.price_changed_at := OLD.price_changed_at;
    IF NEW.price_yen IS DISTINCT FROM OLD.price_yen THEN NEW.price_changed_at := clock_timestamp(); END IF;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER property_news_timestamps_trigger BEFORE INSERT OR UPDATE ON "properties" FOR EACH ROW EXECUTE FUNCTION property_news_timestamps();

-- =============================================================================
-- Ensure Vault tables (article_saves + article_view_history) exist on remote
-- Safe to re-run (IF NOT EXISTS / DROP POLICY IF EXISTS).
-- =============================================================================

CREATE TABLE IF NOT EXISTS article_saves (
  id               UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_hash        TEXT        NOT NULL,
  article_slug     TEXT        NOT NULL,
  article_title    TEXT        NOT NULL,
  article_url      TEXT        NOT NULL,
  article_image    TEXT,
  article_category TEXT,
  saved_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT article_saves_user_slug_key UNIQUE (user_hash, article_slug)
);

CREATE INDEX IF NOT EXISTS idx_as_user ON article_saves (user_hash, saved_at DESC);

ALTER TABLE article_saves ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "as_anon_select" ON article_saves;
DROP POLICY IF EXISTS "as_anon_insert" ON article_saves;
DROP POLICY IF EXISTS "as_anon_delete" ON article_saves;

CREATE POLICY "as_anon_select" ON article_saves FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "as_anon_insert" ON article_saves FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "as_anon_delete" ON article_saves FOR DELETE TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS article_view_history (
  id               UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_hash        TEXT        NOT NULL,
  article_slug     TEXT        NOT NULL,
  article_title    TEXT        NOT NULL,
  article_url      TEXT        NOT NULL,
  article_image    TEXT,
  article_category TEXT,
  viewed_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT article_view_history_user_slug_key UNIQUE (user_hash, article_slug)
);

CREATE INDEX IF NOT EXISTS idx_avh_user_hash_viewed ON article_view_history (user_hash, viewed_at DESC);

ALTER TABLE article_view_history ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "avh_anon_select" ON article_view_history;
DROP POLICY IF EXISTS "avh_anon_insert" ON article_view_history;
DROP POLICY IF EXISTS "avh_anon_update" ON article_view_history;
DROP POLICY IF EXISTS "avh_anon_delete" ON article_view_history;

CREATE POLICY "avh_anon_select" ON article_view_history FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "avh_anon_insert" ON article_view_history FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "avh_anon_update" ON article_view_history FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "avh_anon_delete" ON article_view_history FOR DELETE TO anon, authenticated USING (true);

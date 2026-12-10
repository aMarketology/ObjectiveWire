-- =============================================================================
-- Beefed-Up Comments: Tags, Upvotes, Reports & Moderation
-- Safe to re-run (IF NOT EXISTS / DROP POLICY IF EXISTS).
-- =============================================================================

ALTER TABLE discord_comments
  ADD COLUMN IF NOT EXISTS tag       TEXT    NOT NULL DEFAULT 'discussion' CHECK (tag IN ('source', 'context', 'question', 'discussion')),
  ADD COLUMN IF NOT EXISTS is_hidden BOOLEAN NOT NULL DEFAULT false;

CREATE INDEX IF NOT EXISTS idx_dc_tag ON discord_comments (slug, tag);

CREATE TABLE IF NOT EXISTS comment_votes (
  comment_id UUID        NOT NULL REFERENCES discord_comments(id) ON DELETE CASCADE,
  user_id    UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (comment_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_cv_comment ON comment_votes (comment_id);

ALTER TABLE comment_votes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "cv_public_read" ON comment_votes;
CREATE POLICY "cv_public_read" ON comment_votes
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "cv_auth_insert" ON comment_votes;
CREATE POLICY "cv_auth_insert" ON comment_votes
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "cv_auth_delete" ON comment_votes;
CREATE POLICY "cv_auth_delete" ON comment_votes
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS comment_reports (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  comment_id  UUID        NOT NULL REFERENCES discord_comments(id) ON DELETE CASCADE,
  reporter_id UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reason      TEXT        NOT NULL CHECK (char_length(reason) <= 300),
  status      TEXT        NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'dismissed')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (comment_id, reporter_id)
);

ALTER TABLE comment_reports ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "cr_auth_insert" ON comment_reports;
CREATE POLICY "cr_auth_insert" ON comment_reports
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = reporter_id);

DROP POLICY IF EXISTS "cr_auth_read_own" ON comment_reports;
CREATE POLICY "cr_auth_read_own" ON comment_reports
  FOR SELECT TO authenticated USING (auth.uid() = reporter_id);

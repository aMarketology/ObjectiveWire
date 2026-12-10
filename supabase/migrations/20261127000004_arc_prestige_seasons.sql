-- =============================================================================
-- Seasonal ARC Prestige System (4 Seasons/Year: Spring, Summer, Fall, Winter)
-- Safe to re-run (IF NOT EXISTS / DROP POLICY IF EXISTS).
-- =============================================================================

ALTER TABLE public_profiles
  ADD COLUMN IF NOT EXISTS prestige_count  INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS current_season  TEXT,
  ADD COLUMN IF NOT EXISTS seasonal_badges TEXT[]  NOT NULL DEFAULT '{}';

ALTER TABLE arc_ledger DROP CONSTRAINT IF EXISTS arc_ledger_reason_check;
ALTER TABLE arc_ledger
  ADD CONSTRAINT arc_ledger_reason_check
  CHECK (reason IN (
    'article_read',
    'reading_streak',
    'helpful_reply',
    'fact_check_approved',
    'triage_match',
    'spam_penalty',
    'owner_adjustment',
    'prestige_reset'
  ));

CREATE TABLE IF NOT EXISTS arc_prestiges (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id         UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  season_key      TEXT        NOT NULL,
  season_label    TEXT        NOT NULL,
  prestige_number INTEGER     NOT NULL,
  xp_at_prestige  INTEGER     NOT NULL,
  reward_badge    TEXT        NOT NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ap_user_created ON arc_prestiges (user_id, created_at DESC);

ALTER TABLE arc_prestiges ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "ap_public_read" ON arc_prestiges;
CREATE POLICY "ap_public_read" ON arc_prestiges
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "ap_insert_own" ON arc_prestiges;
CREATE POLICY "ap_insert_own" ON arc_prestiges
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

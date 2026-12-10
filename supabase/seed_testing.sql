-- =============================================================================
-- Seed Sample Comments, Replies & Objective Meter Ratings for Local/Prod Testing
-- Run in Supabase Dashboard -> SQL Editor (vgxzkkigomwmdxtwazeg)
-- Safe to re-run (uses ON CONFLICT DO NOTHING / checks).
-- =============================================================================

-- 1. Seed Discord Comments + Nested Replies on Recent .com & .org Articles
DO $$
DECLARE
  root_mlb UUID;
  root_austin UUID;
  root_gtown UUID;
BEGIN
  -- .com: Tarik Skubal $450M Mets Deal
  IF NOT EXISTS (
    SELECT 1 FROM discord_comments
    WHERE slug = 'mlb/tarik-skubal-450-million-mets-deal-explained'
      AND discord_username = 'CarsonScott'
  ) THEN
    INSERT INTO discord_comments (slug, discord_id, discord_username, discord_avatar, body)
    VALUES (
      'mlb/tarik-skubal-450-million-mets-deal-explained',
      '515984149987852332',
      'Capta1n',
      'https://cdn.discordapp.com/avatars/515984149987852332/a6150285624eda4f364bed3976da4193.png',
      'The $50M AAV vs. luxury tax CBT threshold breakdown is super clear. Also check AP reporting here: https://apnews.com/article/tarik-skubal-new-york-mets-contract-f4cd370e5bc2e048f7e823b4bb5bf008'
    )
    RETURNING id INTO root_mlb;

    INSERT INTO discord_comments (slug, parent_id, discord_id, discord_username, discord_avatar, body)
    VALUES (
      'mlb/tarik-skubal-450-million-mets-deal-explained',
      root_mlb,
      '000000000000000001',
      'CarsonScott',
      '',
      '@Capta1n Agreed—getting this signed right before the Dec 1 CBA deadline changes everything. Related MLB coverage: /mlb/brewers-rays-world-series-game-3-2026'
    );
  END IF;

  -- .org: East Austin M Station Apartments Shooting
  IF NOT EXISTS (
    SELECT 1 FROM discord_comments
    WHERE slug = 'local/austin/east-austin-m-station-apartments-shooting-three-arrested-2026'
  ) THEN
    INSERT INTO discord_comments (slug, discord_id, discord_username, discord_avatar, body)
    VALUES (
      'local/austin/east-austin-m-station-apartments-shooting-three-arrested-2026',
      '515984149987852332',
      'Capta1n',
      'https://cdn.discordapp.com/avatars/515984149987852332/a6150285624eda4f364bed3976da4193.png',
      'Following the Travis County docket on this—will be important to watch when the adult probable cause affidavit is unsealed. Related APD coverage: /local/austin/apd-mail-theft-fraud-ring-eight-arrests-2026'
    )
    RETURNING id INTO root_austin;

    INSERT INTO discord_comments (slug, parent_id, discord_id, discord_username, discord_avatar, body)
    VALUES (
      'local/austin/east-austin-m-station-apartments-shooting-three-arrested-2026',
      root_austin,
      '000000000000000001',
      'CarsonScott',
      '',
      '@Capta1n Keeping an eye on FOX 7 updates here: https://www.fox7austin.com/news/east-austin-shooting-leaves-1-injured-3-suspects-custody-apd'
    );
  END IF;

  -- .org: Georgetown The District Aftermath
  IF NOT EXISTS (
    SELECT 1 FROM discord_comments
    WHERE slug = 'local/greater-texas/georgetown-the-district-real-estate-fraud-aftermath'
  ) THEN
    INSERT INTO discord_comments (slug, discord_id, discord_username, discord_avatar, body)
    VALUES (
      'local/greater-texas/georgetown-the-district-real-estate-fraud-aftermath',
      '515984149987852332',
      'Capta1n',
      'https://cdn.discordapp.com/avatars/515984149987852332/a6150285624eda4f364bed3976da4193.png',
      'The Texas Civil Practice & Remedies Code § 41.008 punitive cap breakdown is key here, especially with the federal SEC receivership taking priority. See original verdict: /local/greater-texas/georgetown-the-district-400m-fraud-verdict-2026'
    )
    RETURNING id INTO root_gtown;

    INSERT INTO discord_comments (slug, parent_id, discord_id, discord_username, discord_avatar, body)
    VALUES (
      'local/greater-texas/georgetown-the-district-real-estate-fraud-aftermath',
      root_gtown,
      '000000000000000001',
      'CarsonScott',
      '',
      '@Capta1n Fifth Circuit docket is also worth tracking: https://dockets.justia.com/docket/circuit-courts/ca5/24-40291'
    );
  END IF;
END $$;

-- 2. Seed Objective Meter Ratings using existing auth.users
INSERT INTO article_scores (site_domain, slug, user_id, verdict, arc_weight)
SELECT
  v.site_domain,
  v.slug,
  u.id,
  v.verdict,
  v.arc_weight
FROM (
  SELECT id FROM auth.users ORDER BY created_at ASC LIMIT 1
) u
CROSS JOIN (
  VALUES
    ('objectivewire.com', 'mlb/tarik-skubal-450-million-mets-deal-explained', 'objective', 2),
    ('objectivewire.org', 'local/austin/east-austin-m-station-apartments-shooting-three-arrested-2026', 'objective', 2),
    ('objectivewire.org', 'local/greater-texas/georgetown-the-district-real-estate-fraud-aftermath', 'objective', 3)
) AS v(site_domain, slug, verdict, arc_weight)
ON CONFLICT (site_domain, slug, user_id) DO NOTHING;

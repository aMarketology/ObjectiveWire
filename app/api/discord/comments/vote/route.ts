import { NextRequest, NextResponse } from 'next/server';
import { createAuthClient, createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const authSupabase = await createAuthClient();
  const { data: { user } } = await authSupabase.auth.getUser();
  if (!user?.id || user.is_anonymous) {
    return NextResponse.json({ error: 'Sign in with Discord to upvote comments.' }, { status: 401 });
  }

  let body: { commentId?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const commentId = body.commentId?.trim();
  if (!commentId) {
    return NextResponse.json({ error: 'Missing commentId' }, { status: 400 });
  }

  const { data: existing } = await authSupabase
    .from('comment_votes')
    .select('comment_id')
    .eq('comment_id', commentId)
    .eq('user_id', user.id)
    .maybeSingle();

  let voted = false;
  if (existing) {
    await authSupabase
      .from('comment_votes')
      .delete()
      .eq('comment_id', commentId)
      .eq('user_id', user.id);
    voted = false;
  } else {
    const { error } = await authSupabase
      .from('comment_votes')
      .insert({ comment_id: commentId, user_id: user.id });
    if (error) {
      return NextResponse.json({ error: 'Failed to upvote' }, { status: 500 });
    }
    voted = true;
  }

  const supabase = await createClient();
  const { count } = await supabase
    .from('comment_votes')
    .select('comment_id', { count: 'exact', head: true })
    .eq('comment_id', commentId);

  const upvotes = count ?? 0;

  // Sync new upvote directly to the article's Discord Forum thread
  const webhookUrl = process.env.DISCORD_COMMENTS_WEBHOOK_URL;
  if (voted && webhookUrl) {
    try {
      const { data: cmt } = await supabase
        .from('discord_comments')
        .select('slug, discord_username, body')
        .eq('id', commentId)
        .maybeSingle();

      if (cmt?.slug) {
        const cleanSlug = cmt.slug.replace(/^\/+/, '');
        const { data: thread } = await supabase
          .from('discord_threads')
          .select('thread_id')
          .or(`slug.eq.${cleanSlug},slug.ilike.%:${cleanSlug}`)
          .limit(1)
          .maybeSingle();

        if (thread?.thread_id) {
          const voterName =
            user.user_metadata?.custom_claims?.global_name
            ?? user.user_metadata?.full_name
            ?? user.user_metadata?.name
            ?? 'Reader';
          const params = new URLSearchParams({ thread_id: thread.thread_id });
          await fetch(`${webhookUrl}?${params.toString()}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              username: 'ObjectiveWire Signals',
              embeds: [
                {
                  color: 0x10b981,
                  description: `▲ **${voterName}** upvoted **${cmt.discord_username}**'s comment (Total: **${upvotes}**):\n> ${cmt.body.slice(0, 180)}`,
                },
              ],
            }),
          });
        }
      }
    } catch {
      /* never fail upvote on webhook error */
    }
  }

  return NextResponse.json({ voted, upvotes });
}

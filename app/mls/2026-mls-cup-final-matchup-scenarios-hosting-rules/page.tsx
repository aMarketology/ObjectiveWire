import type { Metadata } from 'next';
import Link from 'next/link';
import QuickArticle from '@/components/articles/QuickArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/mls/2026-mls-cup-final-matchup-scenarios-hosting-rules';
const ARTICLE_URL = `https://www.objectivewire.com${SLUG}`;
const OG_IMAGE = '/thumbnails/mls-2026-mls-cup-final-matchup-scenarios-hosting-rules.jpg';

export const metadata: Metadata = {
  title: 'Four Possible Showdowns: Breaking Down the 2026 MLS Cup Final Matchup Scenarios',
  description:
    'With the Conference Finals kicking off on December 12, four clubs remain alive for the 2026 MLS Cup Final on December 18. See every possible championship matchup and hosting scenario.',
  keywords: [
    '2026 MLS Cup Final matchup teams date',
    'MLS Cup 2026 possible matchups',
    'New England Revolution Charlotte FC Vancouver Whitecaps St Louis City SC',
    '2026 MLS Cup hosting rules',
    'December 18 2026 MLS Cup schedule',
  ],
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    title: 'Four Possible Showdowns: Breaking Down the 2026 MLS Cup Final Matchup Scenarios',
    description:
      'With the Conference Finals kicking off on December 12, four clubs remain alive for the 2026 MLS Cup Final on December 18. See every possible championship matchup and hosting scenario.',
    type: 'article',
    url: ARTICLE_URL,
    siteName: 'Objective Wire',
    authors: ['Jack Brennan'],
    publishedTime: '2026-12-10T06:00:00Z',
    modifiedTime: '2026-12-10T06:00:00Z',
    section: 'Sports',
    tags: ['MLS', 'MLS Cup 2026', 'Conference Finals', 'Vancouver Whitecaps', 'New England Revolution', 'Charlotte FC', 'St. Louis CITY SC'],
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: '2026 MLS Cup Final Matchup Scenarios and Hosting Rules' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '2026 MLS Cup Final Matchup Guide: Conference Finalists, Hosting Rules, and Dec. 18 Kickoff',
    description:
      'Four clubs remain alive for the 2026 MLS Cup Final on December 18. Explore every possible pairing and hosting tiebreaker.',
    images: [OG_IMAGE],
  },
};

export default function MLSCupFinalMatchupScenariosPage() {
  return (
    <>
      <NewsArticleSchema
        title="Four Possible Showdowns: Breaking Down the 2026 MLS Cup Final Matchup Scenarios"
        description="With the Conference Finals kicking off on December 12, four clubs remain alive for the 2026 MLS Cup Final on December 18. See every possible championship matchup and hosting scenario."
        author="Jack Brennan"
        authorUrl="https://www.objectivewire.com/authors/jack-brennan"
        publishedTime="2026-12-10T06:00:00Z"
        modifiedTime="2026-12-10T06:00:00Z"
        articleUrl={ARTICLE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Sports"
        keywords={[
          '2026 MLS Cup Final matchup teams date',
          'MLS Cup 2026 possible matchups',
          '2026 MLS Cup hosting rules',
          'December 18 2026 MLS Cup schedule',
        ]}
      />

      <QuickArticle
        title="Four Possible Showdowns: Breaking Down the 2026 MLS Cup Final Matchup Scenarios"
        subtitle="The race for the Philip F. Anschutz Trophy has narrowed to four clubs ahead of Saturday's single-elimination Conference Finals, setting the stage for the 2026 MLS Cup Final in prime time on Friday, December 18, 2026."
        department="MLS"
        category="Sports"
        accentColor="green"
        publishDate="December 10, 2026"
        readTime="5 min read"
        author={{ name: 'Jack Brennan', slug: 'jack-brennan' }}
        heroImage={{
          src: OG_IMAGE,
          alt: '2026 MLS Cup Final possible matchups and Conference Finals bracket',
          caption: 'Four clubs compete on December 12 for the two spots in the December 18 MLS Cup Final.',
        }}
        breadcrumbs={[
          { href: '/', label: 'Home' },
          { href: '/mls', label: 'MLS' },
          { href: '/mls/2026-mls-cup-playoffs-recap-upsets-bracket', label: 'Playoffs Recap' },
          { href: SLUG, label: 'Final Matchup Scenarios' },
        ]}
        sources={[
          {
            number: 1,
            title: 'MLS Soccer: Audi 2026 MLS Cup Playoffs Conference Final Matchups & Schedule',
            url: 'https://www.mlssoccer.com/playoffs/2026/news/audi-2026-mls-cup-playoffs-conference-final-matchups-schedule',
            publisher: 'MLSsoccer.com',
          },
          {
            number: 2,
            title: 'MLS Soccer: Conference Finals Format & MLS Cup Hosting Rules',
            url: 'https://www.mlssoccer.com/playoffs/2026/news/conference-finals-format-key-info-audi-2026-mls-cup-playoffs',
            publisher: 'MLSsoccer.com',
          },
          {
            number: 3,
            title: 'MLS Soccer: Official 2026 Audi MLS Cup Playoffs Bracket',
            url: 'https://www.mlssoccer.com/playoffs/2026/bracket/',
            publisher: 'MLSsoccer.com',
          },
          {
            number: 4,
            title: 'FOX Sports: 2026 MLS Cup Final Matchup & Schedule Hub',
            url: 'https://www.foxsports.com/soccer/mls-mls-cup-finalist-1-vs-mls-cup-finalist-2-dec-18-2026-game-boxscore-1106111',
            publisher: 'FOX Sports',
          },
        ]}
        relatedArticles={[
          {
            href: '/mls/2026-mls-cup-playoffs-recap-upsets-bracket',
            title: 'Giants Fallen: How Upsets, Sweeps, and Late Drama Shaped the 2026 MLS Cup Playoffs',
            category: 'Sports',
          },
          {
            href: '/mls/2026-mls-cup-odds-favorites-predictions',
            title: '2026 MLS Cup Odds & Favorites: Nashville SC Leads Entering the Postseason, Despite Early Chaos',
            category: 'Sports',
          },
          {
            href: '/mls/how-do-the-mls-playoffs-work-2026',
            title: 'How the 2026 MLS Cup Playoffs Work: Format, Championship Date, Prize & Where to Watch',
            category: 'Sports',
          },
          { href: '/mls', title: 'MLS Hub | Scores, Standings, and Postseason News', category: 'Sports' },
        ]}
        tags={['MLS', 'MLS Cup 2026', 'Conference Finals', 'Vancouver Whitecaps', 'New England Revolution', 'Charlotte FC', 'St. Louis CITY SC']}
      >
        <p>
          The race for the Philip F. Anschutz Trophy has narrowed to four clubs ahead of Saturday&apos;s single-elimination Conference Finals, setting the stage for the <strong>2026 MLS Cup Final</strong> in prime time on <strong>Friday, December 18, 2026</strong>.
        </p>

        <p>
          In the Eastern Conference, No. 3 seed <strong>New England Revolution</strong> host No. 5 seed <strong>Charlotte FC</strong> at Gillette Stadium. Out West, top-seeded <strong>Vancouver Whitecaps FC</strong> welcome No. 3 seed <strong>St. Louis CITY SC</strong> to BC Place. Because Major League Soccer awards MLS Cup hosting rights to the finalist with the higher regular-season points total, Saturday&apos;s winners will immediately determine both the championship pairing and the host city for December 18.
        </p>

        <div className="my-6 not-prose rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 font-mono text-xs sm:text-sm text-gray-800">
          <div className="font-bold text-emerald-900 uppercase tracking-wider mb-2">2026 MLS CUP FINAL OVERVIEW</div>
          <div className="space-y-1">
            <div>├── <strong>Championship Date:</strong> Friday, December 18, 2026 (Primetime Kickoff)</div>
            <div>├── <strong>Conference Finals Date:</strong> Saturday, December 12, 2026 (6:30 PM ET &amp; 9:00 PM ET)</div>
            <div>├── <strong>Eastern Conference Finalists:</strong> (3) New England Revolution (58 pts) vs. (5) Charlotte FC (54 pts)</div>
            <div>├── <strong>Western Conference Finalists:</strong> (1) Vancouver Whitecaps FC (64 pts) vs. (3) St. Louis CITY SC (54 pts)</div>
            <div>└── <strong>Broadcast Partners:</strong> Apple TV (Global), FOX, FOX Deportes, TSN, RDS</div>
          </div>
        </div>

        <h2>The Four Possible 2026 MLS Cup Final Matchups</h2>

        <p>
          Depending on Saturday&apos;s Conference Final results, the December 18 championship match will lock into one of four distinct scenarios (see our <Link href="/mls/2026-mls-cup-playoffs-recap-upsets-bracket" className="text-emerald-700 font-semibold hover:underline">full 2026 MLS Cup Playoffs recap</Link> for how each club survived the earlier rounds):
        </p>

        <div className="my-8 not-prose overflow-x-auto rounded-xl border border-emerald-200 shadow-sm">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-emerald-700 text-white">
                <th className="px-4 py-3 text-left font-bold">Possible Final Matchup</th>
                <th className="px-4 py-3 text-left font-bold">Host Club &amp; Stadium</th>
                <th className="px-4 py-3 text-left font-bold">Regular-Season Points Split</th>
                <th className="px-4 py-3 text-left font-bold">Primary Storyline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-100 bg-white">
              <tr>
                <td className="px-4 py-3 font-semibold text-gray-900">Vancouver Whitecaps FC vs. New England Revolution</td>
                <td className="px-4 py-3 text-gray-700">Vancouver Whitecaps FC (BC Place)</td>
                <td className="px-4 py-3 text-gray-700">Vancouver (64 pts) vs. New England (58 pts)</td>
                <td className="px-4 py-3 text-gray-700">Vancouver seeks redemption after its 2025 MLS Cup loss; New England chases its first title after five prior runner-up finishes.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-gray-900">Vancouver Whitecaps FC vs. Charlotte FC</td>
                <td className="px-4 py-3 text-gray-700">Vancouver Whitecaps FC (BC Place)</td>
                <td className="px-4 py-3 text-gray-700">Vancouver (64 pts) vs. Charlotte (54 pts)</td>
                <td className="px-4 py-3 text-gray-700">Top Western seed hosts a surging fifth-year Charlotte squad playing in its first-ever MLS Cup Final.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-gray-900">New England Revolution vs. St. Louis CITY SC</td>
                <td className="px-4 py-3 text-gray-700">New England Revolution (Gillette Stadium)</td>
                <td className="px-4 py-3 text-gray-700">New England (58 pts) vs. St. Louis (54 pts)</td>
                <td className="px-4 py-3 text-gray-700">Battle of veteran organization vs. St. Louis&apos;s unbeaten streak since late July with midfielder Alex Mățan.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-gray-900">St. Louis CITY SC vs. Charlotte FC</td>
                <td className="px-4 py-3 text-gray-700">St. Louis CITY SC (Energizer Park)</td>
                <td className="px-4 py-3 text-gray-700">Tied at 54 pts (St. Louis holds wins tiebreaker)</td>
                <td className="px-4 py-3 text-gray-700">All-expansion championship clash featuring two clubs making their debut MLS Cup Final appearances.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>How Hosting Tiebreakers Work for December 18</h2>

        <p>
          Under MLS postseason regulations, the finalist with the better regular-season record hosts MLS Cup 2026:
        </p>

        <ul>
          <li>
            <strong>Vancouver Controls Its Own Destiny:</strong> With 64 regular-season points, Vancouver holds more points than every remaining team. If the Whitecaps defeat St. Louis on Saturday night, BC Place automatically hosts the final.
          </li>
          <li>
            <strong>New England Hosts If Vancouver Falls:</strong> If St. Louis upsets Vancouver in the West, a New England win over Charlotte guarantees Gillette Stadium hosts the final (58 points to 54).
          </li>
          <li>
            <strong>The 54-Point Tiebreaker:</strong> If both No. 3 St. Louis and No. 5 Charlotte advance, both clubs enter tied at 54 regular-season points—meaning St. Louis would host at Energizer Park based on total regular-season wins.
          </li>
        </ul>
      </QuickArticle>
    </>
  );
}

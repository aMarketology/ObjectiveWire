import type { Metadata } from 'next';
import Link from 'next/link';
import QuickArticle from '@/components/articles/QuickArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/mls/2026-mls-cup-playoffs-recap-upsets-bracket';
const ARTICLE_URL = `https://www.objectivewire.com${SLUG}`;
const OG_IMAGE = '/thumbnails/mls-2026-mls-cup-playoffs-recap-upsets-bracket.jpg';

export const metadata: Metadata = {
  title: 'Giants Fallen: How Upsets, Sweeps, and Late Drama Shaped the 2026 MLS Cup Playoffs',
  description:
    "From defending champion Inter Miami's Round One sweep to top-seeded Nashville SC's shock exit, relive every pivotal moment that shaped the 2026 Audi MLS Cup Playoffs.",
  keywords: [
    '2026 MLS Cup Playoffs recap bracket upsets',
    'Inter Miami eliminated 2026 playoffs',
    'Nashville SC upset FC Cincinnati',
    'how Vancouver New England Charlotte St Louis reached Conference Finals',
    '2026 MLS Cup Playoffs results',
  ],
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    title: 'Giants Fallen: How Upsets, Sweeps, and Late Drama Shaped the 2026 MLS Cup Playoffs',
    description:
      "From defending champion Inter Miami's Round One sweep to top-seeded Nashville SC's shock exit, relive every pivotal moment that shaped the 2026 Audi MLS Cup Playoffs.",
    type: 'article',
    url: ARTICLE_URL,
    siteName: 'Objective Wire',
    authors: ['Jack Brennan'],
    publishedTime: '2026-12-10T06:30:00Z',
    modifiedTime: '2026-12-10T06:30:00Z',
    section: 'Sports',
    tags: ['MLS', 'MLS Cup Playoffs', 'Inter Miami', 'Nashville SC', 'FC Cincinnati', 'Columbus Crew', 'St. Louis CITY SC'],
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: '2026 MLS Cup Playoffs Full Recap and Bracket Upsets' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Road to the 2026 MLS Cup Final: Full Recap of Every Upset and Series Through the Semifinals',
    description:
      'Relive every upset, sweep, and late goal from the Wild Card round through the Conference Semifinals of the 2026 MLS Cup Playoffs.',
    images: [OG_IMAGE],
  },
};

export default function MLSCupPlayoffsRecapPage() {
  return (
    <>
      <NewsArticleSchema
        title="Giants Fallen: How Upsets, Sweeps, and Late Drama Shaped the 2026 MLS Cup Playoffs"
        description="From defending champion Inter Miami's Round One sweep to top-seeded Nashville SC's shock exit, relive every pivotal moment that shaped the 2026 Audi MLS Cup Playoffs."
        author="Jack Brennan"
        authorUrl="https://www.objectivewire.com/authors/jack-brennan"
        publishedTime="2026-12-10T06:30:00Z"
        modifiedTime="2026-12-10T06:30:00Z"
        articleUrl={ARTICLE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Sports"
        keywords={[
          '2026 MLS Cup Playoffs recap bracket upsets',
          'Inter Miami eliminated 2026 playoffs',
          'Nashville SC upset FC Cincinnati',
          '2026 MLS Cup Playoffs results',
        ]}
      />

      <QuickArticle
        title="Giants Fallen: How Upsets, Sweeps, and Late Drama Shaped the 2026 MLS Cup Playoffs"
        subtitle="From defending champion Inter Miami's Round One sweep to top-seeded Nashville SC's shock exit, relive every pivotal moment that shaped the 2026 Audi MLS Cup Playoffs."
        department="MLS"
        category="Sports"
        accentColor="green"
        publishDate="December 10, 2026"
        readTime="6 min read"
        author={{ name: 'Jack Brennan', slug: 'jack-brennan' }}
        heroImage={{
          src: OG_IMAGE,
          alt: '2026 MLS Cup Playoffs bracket upsets and Conference Finals path',
          caption: 'Twenty-five postseason matches and 72 goals narrowed the 18-team field to four Conference Finalists.',
        }}
        breadcrumbs={[
          { href: '/', label: 'Home' },
          { href: '/mls', label: 'MLS' },
          { href: '/mls/2026-mls-cup-final-matchup-scenarios-hosting-rules', label: 'Final Matchup Scenarios' },
          { href: SLUG, label: 'Playoffs Recap' },
        ]}
        sources={[
          {
            number: 1,
            title: 'MLS Soccer: St. Louis CITY — How They Reached the Western Conference Final',
            url: 'https://www.mlssoccer.com/playoffs/2026/news/st-louis-city-how-they-reached-the-western-conference-final-2026',
            publisher: 'MLSsoccer.com',
          },
          {
            number: 2,
            title: 'MLS Soccer: Charlotte FC March Into Eastern Conference Final With Second-Half Goalfest',
            url: 'https://www.mlssoccer.com/playoffs/2026/news/charlotte-fc-march-into-eastern-conference-final-with-second-half-goalfest',
            publisher: 'MLSsoccer.com',
          },
          {
            number: 3,
            title: 'MLS Soccer: 2026 Audi MLS Cup Playoffs Official Bracket & Match Logs',
            url: 'https://www.mlssoccer.com/playoffs/2026/bracket/',
            publisher: 'MLSsoccer.com',
          },
          {
            number: 4,
            title: 'ESPN: Major League Soccer 2026 Postseason Results & Coverage',
            url: 'https://www.espn.com/soccer/league/_/name/usa.1',
            publisher: 'ESPN',
          },
        ]}
        relatedArticles={[
          {
            href: '/mls/2026-mls-cup-final-matchup-scenarios-hosting-rules',
            title: 'Four Possible Showdowns: Breaking Down the 2026 MLS Cup Final Matchup Scenarios',
            category: 'Sports',
          },
          {
            href: '/mls/fc-cincinnati-nashville-sc-mls-cup-playoffs-opener-2026',
            title: 'Road Statement: FC Cincinnati Edges Nashville SC 1-0 in MLS Cup Playoffs Opener',
            category: 'Sports',
          },
          {
            href: '/mls/inter-miami-columbus-crew-3-0-messi-red-card-controversy-2026',
            title: 'Brink of Elimination: Inter Miami Fall 3-0 to Columbus Crew Amid Messi Controversy',
            category: 'Sports',
          },
          { href: '/mls', title: 'MLS Hub | Scores, Standings, and Postseason News', category: 'Sports' },
        ]}
        tags={['MLS', 'MLS Cup Playoffs', 'Inter Miami', 'Nashville SC', 'FC Cincinnati', 'Columbus Crew', 'St. Louis CITY SC']}
      >
        <p>
          When the <strong>2026 Audi MLS Cup Playoffs</strong> kicked off on November 19, oddsmakers expected a collision course between defending champion <strong>Inter Miami CF</strong> and runaway Supporters&apos; Shield winner <strong>Nashville SC</strong> (77 points). Instead, the 31st postseason in league history delivered an immediate wave of upsets that cleared the Eastern Conference favorites before December even arrived.
        </p>

        <p>
          Across 25 tournament matches featuring 72 total goals (2.88 per game) and more than 548,000 fans in attendance, four resilient contenders emerged to claim the final spots in Saturday&apos;s Conference Finals—setting up <Link href="/mls/2026-mls-cup-final-matchup-scenarios-hosting-rules" className="text-emerald-700 font-semibold hover:underline">four distinct MLS Cup Final matchup and hosting scenarios</Link>.
        </p>

        <div className="my-6 not-prose rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 font-mono text-xs sm:text-sm text-gray-800">
          <div className="font-bold text-emerald-900 uppercase tracking-wider mb-2">2026 PLAYOFFS BY THE NUMBERS (THROUGH CONFERENCE SEMIFINALS)</div>
          <div className="space-y-1">
            <div>├── <strong>Tournament Window:</strong> November 19 – December 18, 2026 (18 Teams)</div>
            <div>├── <strong>Matches Played &amp; Goals:</strong> 25 Matches | 72 Goals Scored (2.88 Goals/Match)</div>
            <div>├── <strong>Major Eliminations:</strong> (1) Nashville SC (77 pts) &amp; (2) Inter Miami CF (Defending Champions)</div>
            <div>├── <strong>Top Goal Scorers:</strong> Preston Judd (San Jose) &amp; Gonzalo Tapia (Columbus) — 3 Goals Each</div>
            <div>└── <strong>Historic Streak:</strong> First MLS Playoffs without a New York-area club since 2009</div>
          </div>
        </div>

        <h2>Round One Shockwaves: Miami and Nashville Swept Out</h2>

        <p>
          The Eastern Conference bracket was blown wide open during the Best-of-3 Round One series:
        </p>

        <ul>
          <li>
            <strong>Columbus Sweeps Inter Miami:</strong> No. 7 seed Columbus Crew stunned No. 2 Inter Miami in two straight matches, riding two goals from Gonzalo Tapia to a 3-0 Game 1 rout before sealing the sweep with a 92nd-minute stoppage-time winner in Game 2.
          </li>
          <li>
            <strong>Wild Card Cincinnati Topples Nashville:</strong> After defeating Orlando City 3-1 in the Wild Card round, No. 9 FC Cincinnati stunned top-seeded Nashville SC with back-to-back 1-0 victories, neutralizing the league&apos;s highest-scoring regular-season club.
          </li>
        </ul>

        <h2>How Each Conference Finalist Reached the Final Four</h2>

        <ul>
          <li>
            <strong>Vancouver Whitecaps FC (West No. 1):</strong> The Western Conference regular-season champions swept Real Salt Lake (2-0, 1-0) in Round One before outgunning the San Jose Earthquakes 4-2 in a high-octane Conference Semifinal at BC Place.
          </li>
          <li>
            <strong>New England Revolution (East No. 3):</strong> After surviving a three-game Round One battle against the Philadelphia Union (2-0, 0-1, 2-1), New England edged giant-killer Columbus 2-1 in the semifinals behind Carles Gil&apos;s late penalty conversion to reach its first Conference Final since 2014.
          </li>
          <li>
            <strong>Charlotte FC (East No. 5):</strong> Under third-year head coach Dean Smith, Charlotte swept Chicago Fire FC (2-1, 2-1) in Round One before breaking open a tight semifinal against FC Cincinnati with a 3-1 second-half surge bookended by Allan Saint-Maximin and Pep Biel.
          </li>
          <li>
            <strong>St. Louis CITY SC (West No. 3):</strong> Guided by first-year head coach Yoann Damet, St. Louis outlasted Son Heung-Min, Denis Bouanga, and LAFC in a dramatic three-game Round One series (3-2, 1-4, 1-0) decided by Alex Mățan—extending their unbeaten run with Mățan on the pitch to 11 wins and 5 draws—before upsetting 10-man FC Dallas 2-0 on the road via goals from Simon Becher and Dante Polvara.
          </li>
        </ul>

        <h2>2026 MLS Cup Playoffs Results Summary</h2>

        <div className="my-8 not-prose overflow-x-auto rounded-xl border border-emerald-200 shadow-sm">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-emerald-700 text-white">
                <th className="px-4 py-3 text-left font-bold">Round</th>
                <th className="px-4 py-3 text-left font-bold">Matchup</th>
                <th className="px-4 py-3 text-left font-bold">Result / Series Score</th>
                <th className="px-4 py-3 text-left font-bold">Key Decisive Moment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-100 bg-white">
              <tr>
                <td className="px-4 py-2.5 font-medium text-gray-900">East Wild Card</td>
                <td className="px-4 py-2.5 text-gray-700">Orlando City vs. FC Cincinnati</td>
                <td className="px-4 py-2.5 font-semibold text-gray-900">CIN wins 3–1</td>
                <td className="px-4 py-2.5 text-gray-700">Cincinnati advances to face top-seeded Nashville</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-gray-900">West Wild Card</td>
                <td className="px-4 py-2.5 text-gray-700">Seattle Sounders vs. Real Salt Lake</td>
                <td className="px-4 py-2.5 font-semibold text-gray-900">RSL wins 1–1 (4–2 PKs)</td>
                <td className="px-4 py-2.5 text-gray-700">RSL advances via penalty shootout</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-gray-900">East Round 1</td>
                <td className="px-4 py-2.5 text-gray-700">Nashville SC vs. FC Cincinnati</td>
                <td className="px-4 py-2.5 font-semibold text-gray-900">CIN wins 2–0 (1–0, 1–0)</td>
                <td className="px-4 py-2.5 text-gray-700">No. 9 seed sweeps 77-point Supporters&apos; Shield winners</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-gray-900">East Round 1</td>
                <td className="px-4 py-2.5 text-gray-700">Inter Miami vs. Columbus Crew</td>
                <td className="px-4 py-2.5 font-semibold text-gray-900">CLB wins 2–0 (3–0, 1–0)</td>
                <td className="px-4 py-2.5 text-gray-700">Rodríguez 90+2&apos; winner eliminates defending champions</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-gray-900">East Round 1</td>
                <td className="px-4 py-2.5 text-gray-700">New England vs. Philadelphia</td>
                <td className="px-4 py-2.5 font-semibold text-gray-900">NE wins 2–1 (2–0, 0–1, 2–1)</td>
                <td className="px-4 py-2.5 text-gray-700">Revolution take decisive Game 3 at home</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-gray-900">East Round 1</td>
                <td className="px-4 py-2.5 text-gray-700">Chicago Fire vs. Charlotte FC</td>
                <td className="px-4 py-2.5 font-semibold text-gray-900">CLT wins 2–0 (2–1, 2–1)</td>
                <td className="px-4 py-2.5 text-gray-700">Charlotte sweeps back-to-back one-goal games</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-gray-900">West Round 1</td>
                <td className="px-4 py-2.5 text-gray-700">Vancouver vs. Real Salt Lake</td>
                <td className="px-4 py-2.5 font-semibold text-gray-900">VAN wins 2–0 (2–0, 1–0)</td>
                <td className="px-4 py-2.5 text-gray-700">Whitecaps post consecutive clean sheets</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-gray-900">West Round 1</td>
                <td className="px-4 py-2.5 text-gray-700">FC Dallas vs. Portland Timbers</td>
                <td className="px-4 py-2.5 font-semibold text-gray-900">DAL wins 2–0 (3–0, 2–2 [5–3 PKs])</td>
                <td className="px-4 py-2.5 text-gray-700">Dallas survives Game 2 shootout</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-gray-900">West Round 1</td>
                <td className="px-4 py-2.5 text-gray-700">St. Louis CITY vs. LAFC</td>
                <td className="px-4 py-2.5 font-semibold text-gray-900">STL wins 2–1 (3–2, 1–4, 1–0)</td>
                <td className="px-4 py-2.5 text-gray-700">Alex Mățan scores Game 3 series winner</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-gray-900">West Round 1</td>
                <td className="px-4 py-2.5 text-gray-700">San Jose vs. Houston Dynamo</td>
                <td className="px-4 py-2.5 font-semibold text-gray-900">SJ wins 2–1 (2–1, 2–3, 3–1)</td>
                <td className="px-4 py-2.5 text-gray-700">Earthquakes pull away in Game 3</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-gray-900">East Semifinal</td>
                <td className="px-4 py-2.5 text-gray-700">New England vs. Columbus Crew</td>
                <td className="px-4 py-2.5 font-semibold text-gray-900">NE wins 2–1</td>
                <td className="px-4 py-2.5 text-gray-700">Carles Gil converts late penalty kick</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-gray-900">East Semifinal</td>
                <td className="px-4 py-2.5 text-gray-700">Charlotte FC vs. FC Cincinnati</td>
                <td className="px-4 py-2.5 font-semibold text-gray-900">CLT wins 3–1</td>
                <td className="px-4 py-2.5 text-gray-700">Saint-Maximin &amp; Pep Biel spark second-half surge</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-gray-900">West Semifinal</td>
                <td className="px-4 py-2.5 text-gray-700">Vancouver vs. San Jose</td>
                <td className="px-4 py-2.5 font-semibold text-gray-900">VAN wins 4–2</td>
                <td className="px-4 py-2.5 text-gray-700">Whitecaps win six-goal thriller at BC Place</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-gray-900">West Semifinal</td>
                <td className="px-4 py-2.5 text-gray-700">FC Dallas vs. St. Louis CITY</td>
                <td className="px-4 py-2.5 font-semibold text-gray-900">STL wins 2–0</td>
                <td className="px-4 py-2.5 text-gray-700">Simon Becher &amp; Dante Polvara punish 10-man Dallas</td>
              </tr>
            </tbody>
          </table>
        </div>
      </QuickArticle>
    </>
  );
}

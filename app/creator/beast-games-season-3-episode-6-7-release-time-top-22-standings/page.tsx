import type { Metadata } from 'next';
import Link from 'next/link';
import { NewsArticle } from '@/components/articles/NewsArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';
import BeastGamesEliminationPoll from '@/components/engagement/BeastGamesEliminationPoll';

export const revalidate = 86400;

const SLUG = '/creator/beast-games-season-3-episode-6-7-release-time-top-22-standings';
const ARTICLE_URL = `https://www.objectivewire.com${SLUG}`;
const OG_IMAGE = '/thumbnails/creator-beast-games-season-3-episode-6-7-release-time-top-22-standings.jpg';

export const metadata: Metadata = {
  title: 'Beast Games Season 3 Episodes 6 & 7 Preview: Release Time, Stakes, and Full Top 22 Standings Ahead of Dec. 30 Drop',
  description:
    'Beast Games: World Champions returns to Prime Video on Wednesday, December 30, 2026, with Episodes 6 and 7. Check the exact release time, remaining Top 22 standings, and the road to the $5 million finale.',
  keywords: [
    'Beast Games Season 3 Episode 6 and 7 release time Top 22 standings',
    'Beast Games Last Ship Standing',
    'Beast Games One Drop From Elimination',
    'Beast Games Season 3 Top 22 contestants',
    'Beast Games Prime Video December 30 2026',
    'George Katamadze Beast Games',
    'Beast Games Season 3 finale schedule',
  ],
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    title: 'Beast Games Season 3 Episodes 6 & 7 Preview: Release Time, Stakes, and Full Top 22 Standings Ahead of Dec. 30 Drop',
    description:
      'Beast Games: World Champions returns to Prime Video on Wednesday, December 30, 2026, with Episodes 6 and 7. Check the exact release time, remaining Top 22 standings, and the road to the $5 million finale.',
    type: 'article',
    url: ARTICLE_URL,
    siteName: 'Objective Wire',
    authors: ['Jack Sterling'],
    publishedTime: '2026-12-29T20:10:00Z',
    modifiedTime: '2026-12-29T20:10:00Z',
    section: 'Creators',
    tags: ['Beast Games', 'MrBeast', 'Prime Video', 'Season 3', 'Top 22', 'Last Ship Standing'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Beast Games Season 3 Episodes 6 and 7 release time and Top 22 standings preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Last Ship Standing & One Drop From Elimination: Everything to Know Before Beast Games Season 3’s Dec. 30 Doubleheader',
    description:
      'Prime Video drops Episodes 6 and 7 at 2:00 a.m. CST on Dec. 30. See the full Top 22 standings, George Katamadze’s doubling pot, and place your elimination pick.',
    images: [OG_IMAGE],
  },
};

export default function BeastGamesSeason3Ep6And7PreviewPage() {
  return (
    <>
      <NewsArticleSchema
        title="Beast Games Season 3 Episodes 6 & 7 Preview: Release Time, Stakes, and Full Top 22 Standings Ahead of Dec. 30 Drop"
        description="Beast Games: World Champions returns to Prime Video on Wednesday, December 30, 2026, with Episodes 6 and 7. Check the exact release time, remaining Top 22 standings, and the road to the $5 million finale."
        author="Jack Sterling"
        authorUrl="https://www.objectivewire.org/authors/jack-sterling"
        publishedTime="2026-12-29T20:10:00Z"
        modifiedTime="2026-12-29T20:10:00Z"
        articleUrl={ARTICLE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Creators"
        keywords={[
          'Beast Games Season 3 Episode 6 and 7 release time Top 22 standings',
          'Beast Games Last Ship Standing',
          'Beast Games One Drop From Elimination',
          'George Katamadze Beast Games',
          'Beast Games Season 3 finale schedule',
        ]}
      />

      <NewsArticle
        title="Beast Games Season 3 Episodes 6 & 7 Preview: Release Time, Stakes, and Full Top 22 Standings"
        subtitle="With Elimination City permanently closed and 174 contestants out, Prime Video drops Episode 6 ('Last Ship Standing') and Episode 7 ('One Drop From Elimination') on Wednesday, December 30, 2026 at 2:00 a.m. CST."
        category="Creators"
        categoryColor="orange"
        topicTag="entertainment"
        publishDate="December 29, 2026"
        readTime="5 min read"
        author={{
          name: 'Jack Sterling',
          role: 'Entertainment & Culture Reporter, Objective Wire',
          authorSlug: 'jack-sterling',
        }}
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Creators', item: '/creator' },
          { name: 'Beast Games Season 3', item: '/creator/beast-games-season-3-release-date-prize-players' },
          { name: 'Ep. 6 & 7 Preview & Top 22 Standings', item: SLUG },
        ]}
        keyTakeaways={[
          'Prime Video premieres Beast Games Season 3 Episode 6 ("Last Ship Standing") and Episode 7 ("One Drop From Elimination") simultaneously on Wednesday, Dec. 30, 2026 at 2:00 a.m. CST (3:00 a.m. EST / 12:00 a.m. PST).',
          'With Elimination City closed, every elimination among the 22 remaining nations in Beast City is permanent ahead of the Jan. 6 semifinals and Jan. 13 $5M finale.',
          'George Katamadze (Georgia) enters with a $125K Lamborghini and a compounding cash pot (up to $1M), while Andreas Tongia (Papua New Guinea) is barred from side cash and playing solely for $5M.',
          'Signed-in readers can bet on which Top 22 contestant gets eliminated next in the interactive prediction table at the end of this guide.',
        ]}
        keyTakeawaysColor="orange"
        faqItems={[
          {
            question: 'What time do Beast Games Season 3 Episodes 6 and 7 come out on Prime Video?',
            answer:
              'Episodes 6 ("Last Ship Standing") and 7 ("One Drop From Elimination") release simultaneously on Amazon Prime Video on Wednesday, December 30, 2026, at 2:00 a.m. CST (3:00 a.m. EST / 12:00 a.m. PST).',
          },
          {
            question: 'How many contestants are left in Beast Games Season 3 entering Episode 6?',
            answer:
              'Twenty-two contestants representing 22 nations remain in Beast City following Episode 5’s Cube Challenge, with 174 players officially eliminated and Elimination City closed.',
          },
          {
            question: 'When is the Beast Games Season 3 finale?',
            answer:
              'Episodes 8 and 9 release Wednesday, January 6, 2027, followed by the Episode 10 Season Finale ("Last Nation Standing Wins $5,000,000") on Wednesday, January 13, 2027.',
          },
        ]}
        tags={['Beast Games', 'MrBeast', 'Prime Video', 'Season 3', 'Top 22', 'Last Ship Standing']}
        slug="beast-games-season-3-episode-6-7-release-time-top-22-standings"
        url={ARTICLE_URL}
        thumbnail={{
          src: OG_IMAGE,
          alt: 'Beast Games Season 3 Episodes 6 and 7 release time and Top 22 standings preview',
        }}
        sidebarMedia={[
          {
            type: 'youtube',
            title: 'Beast Games: World Champions - Official Trailer | Prime Video',
            url: 'https://www.youtube.com/watch?v=MwTXyhfxnN0',
            source: 'Prime Video',
          },
          {
            type: 'link',
            title: 'Objective Wire: Beast Games Season 3 Drama, Betrayals & Eliminations Recap',
            url: 'https://www.objectivewire.com/creator/beast-games-season-3-drama-betrayals-eliminations-recap',
            source: 'Objective Wire',
          },
          {
            type: 'link',
            title: 'Prime Video: Beast Games — Season 3 Official Episode Guide',
            url: 'https://www.primevideo.com/detail/0P3CYGEBRJPVPXCBTT883N9SV8',
            source: 'Prime Video',
          },
          {
            type: 'link',
            title: 'Dexerto: Beast Games Season 3 Results and Eliminations So Far',
            url: 'https://www.dexerto.com/tv-movies/beast-games-season-3-results-winners-eliminations-3437155/',
            source: 'Dexerto',
          },
        ]}
      >
        <p className="lead font-medium text-lg text-gray-800">
          With Elimination City officially closed and 174 contestants out of the running, <strong><em>Beast Games: World Champions</em></strong> enters its ruthless home stretch tomorrow.
        </p>

        <p>
          Prime Video is set to drop a massive mid-season doubleheader on <strong>Wednesday, December 30, 2026</strong>, featuring <strong>Episode 6 (&ldquo;Last Ship Standing&rdquo;)</strong> and <strong>Episode 7 (&ldquo;One Drop From Elimination&rdquo;)</strong>. With only <strong>22 nations</strong> still standing in Beast City—and no underground redemption net left to save anyone—every mistake from here on out is permanent.
        </p>

        <h2>Release Time &amp; How to Watch</h2>
        <p>
          Both new episodes premiere simultaneously on <strong>Amazon Prime Video</strong> on <strong>Wednesday, December 30, 2026, at 2:00 a.m. CST (3:00 a.m. EST / 12:00 a.m. PST)</strong>. Episode 7 carries a listed runtime of 52 minutes.
        </p>

        <h2>What&apos;s at Stake Heading Into Episodes 6 &amp; 7</h2>
        <p>
          The field was narrowed to 22 in <Link href="/creator/beast-games-season-3-drama-betrayals-eliminations-recap" className="text-amber-700 font-semibold hover:underline">Episode 5&apos;s brutal Cube Challenge</Link>, which immediately followed the 9-hour Elimination City endurance test that brought 10 players back into the main game. Heading into <em>Last Ship Standing</em> and <em>One Drop From Elimination</em>, several major dynamics are shaping the board:
        </p>
        <ul>
          <li>
            <strong>No More Second Chances:</strong> With the Elimination City twist resolved, eliminations in Episodes 6 and 7 are final.
          </li>
          <li>
            <strong>High-Stakes Side Prizes:</strong> <strong>George Katamadze (Georgia)</strong> enters the doubleheader holding a massive target on his back—having already won a $125,000 Lamborghini in the Golden Games and a unique doubling cash prize (starting at $15,825) that doubles after every game he survives, up to $1 million.
          </li>
          <li>
            <strong>All-or-Nothing Players:</strong> On the opposite end of the spectrum, <strong>Andreas Tongia (Papua New Guinea)</strong> is locked out of winning any side cash after his Episode 3 captaincy penalty, meaning he is playing strictly for the $5 million grand prize.
          </li>
          <li>
            <strong>Tradeable Advantages:</strong> Several remaining survivors—including <strong>Jafaniah Staples</strong> (Myanmar), <strong>Natayoh</strong> (Timor-Leste), <strong>Daniel Ahola</strong> (Finland), <strong>Franko</strong> (Slovenia), <strong>Kemel Meken</strong> (Kyrgyzstan), <strong>Taú</strong> (Tonga), <strong>Taji</strong> (Cook Islands), and <strong>Agustina Pérez Noble</strong> (Uruguay)—hold Golden Games cash or vehicle prizes that can be leveraged or traded for in-game advantages.
          </li>
        </ul>

        <h2>Full Top 22 Standings Entering Episode 6</h2>
        <p>
          <em>(Note: Standings reflect the 22 survivors advancing out of Episode 5&apos;s Cube Challenge; update this tracker once Episodes 6 and 7 air on Dec. 30.)</em>
        </p>

        <div className="my-8 not-prose overflow-x-auto rounded-xl border border-amber-200 shadow-sm">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-amber-600 text-white">
                <th className="px-4 py-3 text-left font-bold">Contestant</th>
                <th className="px-4 py-3 text-left font-bold">Nation</th>
                <th className="px-4 py-3 text-left font-bold">Notable Status Entering Ep. 6</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-100 bg-white">
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Agustina Pérez Noble</td><td className="px-4 py-2 text-gray-700">Uruguay</td><td className="px-4 py-2 text-gray-700">Golden Games Car Football winner</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Aminah Musa</td><td className="px-4 py-2 text-gray-700">Palestine</td><td className="px-4 py-2 text-gray-700">Top-trending fan favorite entering Ep. 6</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Andreas Tongia</td><td className="px-4 py-2 text-gray-700">Papua New Guinea</td><td className="px-4 py-2 text-gray-700">Eligible only for the $5M grand prize</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Asaf Goren</td><td className="px-4 py-2 text-gray-700">Israel</td><td className="px-4 py-2 text-gray-700">Survived Ep. 5 Cube Challenge</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Barab</td><td className="px-4 py-2 text-gray-700">Marshall Islands</td><td className="px-4 py-2 text-gray-700">Survived Ep. 5 Cube Challenge</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Catherine Hsu</td><td className="px-4 py-2 text-gray-700">Chinese Taipei</td><td className="px-4 py-2 text-gray-700">Never sent to Elimination City</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Daniel Ahola</td><td className="px-4 py-2 text-gray-700">Finland</td><td className="px-4 py-2 text-gray-700">Golden Games Lava Race winner ($50K)</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Edelate Buka</td><td className="px-4 py-2 text-gray-700">Cameroon</td><td className="px-4 py-2 text-gray-700">Elimination City comeback survivor</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Enikő</td><td className="px-4 py-2 text-gray-700">Hungary</td><td className="px-4 py-2 text-gray-700">Elimination City comeback survivor</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Enoch</td><td className="px-4 py-2 text-gray-700">Uganda</td><td className="px-4 py-2 text-gray-700">Survived Ep. 5 Cube Challenge</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Franko</td><td className="px-4 py-2 text-gray-700">Slovenia</td><td className="px-4 py-2 text-gray-700">Golden Games Curling winner ($125K Lamborghini)</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">George Katamadze</td><td className="px-4 py-2 text-gray-700">Georgia</td><td className="px-4 py-2 text-gray-700">Doubling cash prize (up to $1M) + Lamborghini</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Henna</td><td className="px-4 py-2 text-gray-700">Syria</td><td className="px-4 py-2 text-gray-700">Survived Ep. 5 Cube Challenge</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Jafaniah Staples</td><td className="px-4 py-2 text-gray-700">Myanmar</td><td className="px-4 py-2 text-gray-700">Golden Games Lava Race winner ($250K)</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Kemel Meken</td><td className="px-4 py-2 text-gray-700">Kyrgyzstan</td><td className="px-4 py-2 text-gray-700">Golden Games Curling winner ($50K Slingshot)</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Mussa</td><td className="px-4 py-2 text-gray-700">United Arab Emirates</td><td className="px-4 py-2 text-gray-700">Survived Ep. 5 Cube Challenge</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Natayoh</td><td className="px-4 py-2 text-gray-700">Timor-Leste</td><td className="px-4 py-2 text-gray-700">Golden Games Lava Race winner ($100K)</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Rick Petersen</td><td className="px-4 py-2 text-gray-700">Australia</td><td className="px-4 py-2 text-gray-700">Never sent to Elimination City</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Sonia Tucker</td><td className="px-4 py-2 text-gray-700">Sierra Leone</td><td className="px-4 py-2 text-gray-700">Survived Ep. 5 Cube Challenge</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Susana Abundiz</td><td className="px-4 py-2 text-gray-700">Mexico</td><td className="px-4 py-2 text-gray-700">Survived Ep. 5 Cube Challenge</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Taji</td><td className="px-4 py-2 text-gray-700">Cook Islands</td><td className="px-4 py-2 text-gray-700">Golden Games Curling winner ($50K motorcycle)</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-gray-900">Taú</td><td className="px-4 py-2 text-gray-700">Tonga</td><td className="px-4 py-2 text-gray-700">Golden Games Curling winner ($50K Slingshot)</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Remaining Beast Games Season 3 Release Schedule</h2>
        <p>
          After tomorrow&apos;s doubleheader, only three episodes remain before a single nation claims the $5 million grand prize:
        </p>
        <ul>
          <li><strong>Wednesday, Dec. 30, 2026:</strong> Ep. 6 (&ldquo;Last Ship Standing&rdquo;) &amp; Ep. 7 (&ldquo;One Drop From Elimination&rdquo;)</li>
          <li><strong>Wednesday, Jan. 6, 2027:</strong> Ep. 8 (&ldquo;Split $1,000,000 or Steal It All?&rdquo;) &amp; Ep. 9 (&ldquo;Bribe Your Way to Rome&rdquo;)</li>
          <li><strong>Wednesday, Jan. 13, 2027:</strong> Ep. 10 (&ldquo;Last Nation Standing Wins $5,000,000&rdquo; — Season Finale)</li>
        </ul>

        <div className="my-8 rounded-xl border border-amber-200 bg-amber-50/50 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-amber-900 mb-3">
            Beast Games Season 3 Ep. 6 &amp; 7 Quick Intel Grid
          </h3>
          <pre className="font-mono text-xs sm:text-sm text-gray-800 overflow-x-auto whitespace-pre leading-relaxed">
{`Beast Games Season 3 Ep. 6 & 7 Quick Intel Grid
├── Episodes: Ep. 6 ("Last Ship Standing") & Ep. 7 ("One Drop From Elimination")
├── Release Date & Time: Wed, Dec. 30, 2026 at 2:00 AM CST (3:00 AM EST) on Prime Video
├── Remaining Field: 22 Players in Beast City (174 Eliminated; Elimination City closed)
├── Grand Prize: $5,000,000 (1 winner)
├── Next Drop: Ep. 8 & 9 on Wed, Jan. 6, 2027
└── Season Finale: Ep. 10 ("Last Nation Standing Wins $5,000,000") on Wed, Jan. 13, 2027`}
          </pre>
        </div>

        <p>
          The video below previews the high-stakes challenges and drama of <em>Beast Games</em> Season 3 as the remaining players fight for the $5 million prize.
        </p>

        <div className="my-6 aspect-video w-full overflow-hidden rounded-xl border border-gray-200 bg-black shadow-sm">
          <iframe
            className="h-full w-full"
            src="https://www.youtube.com/embed/MwTXyhfxnN0"
            title="Beast Games: World Champions - Official Trailer | Prime Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <BeastGamesEliminationPoll />

        <h2>Verifiable Sources &amp; Further Reading</h2>
        <ul>
          <li>
            Prime Video:{' '}
            <a href="https://www.primevideo.com/detail/0P3CYGEBRJPVPXCBTT883N9SV8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Beast Games — Season 3 Official Episode Guide &amp; Release Times
            </a>
          </li>
          <li>
            Dexerto:{' '}
            <a href="https://www.dexerto.com/tv-movies/beast-games-season-3-results-winners-eliminations-3437155/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Beast Games Season 3 Results and Eliminations So Far
            </a>
          </li>
          <li>
            Wikipedia:{' '}
            <a href="https://en.wikipedia.org/wiki/Beast_Games_season_3" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Beast Games Season 3 Episode Schedule &amp; Contestants
            </a>
          </li>
          <li>
            RealityTally:{' '}
            <a href="https://realitytally.com/beast-games/season-3/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Beast Games Season 3: Who&apos;s Left (Top 22) &amp; Popularity Rankings
            </a>
          </li>
        </ul>
      </NewsArticle>
    </>
  );
}

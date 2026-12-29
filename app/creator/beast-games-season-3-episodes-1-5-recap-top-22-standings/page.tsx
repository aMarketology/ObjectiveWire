import type { Metadata } from 'next';
import Link from 'next/link';
import { NewsArticle } from '@/components/articles/NewsArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/creator/beast-games-season-3-episodes-1-5-recap-top-22-standings';
const ARTICLE_URL = `https://www.objectivewire.com${SLUG}`;
const OG_IMAGE = '/thumbnails/creator-beast-games-season-3-episodes-1-5-recap-top-22-standings.jpg';

export const metadata: Metadata = {
  title: 'Beast Games Season 3 (Ep. 1–5) Recap & Top 22 Standings: Everything to Know Before Dec. 30’s Episodes 6 & 7',
  description:
    'Catch up on Beast Games: World Champions before Episodes 6 and 7 drop on Prime Video on December 30, 2026. Review every twist from Episodes 1–5, the 22 remaining players, and who holds the biggest cash advantages.',
  keywords: [
    'Beast Games Season 3 Episodes 1-5 recap',
    'Beast Games Season 3 Episode 6 Episode 7 December 30',
    'Beast Games World Champions Top 22 remaining',
    'Beast Games Season 3 Last Ship Standing',
    'One Drop From Elimination',
    'Beast Games Season 3 standings prize leaders',
  ],
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    title: 'Beast Games Season 3 (Ep. 1–5) Recap & Top 22 Standings: Everything to Know Before Dec. 30’s Episodes 6 & 7',
    description:
      'Catch up on Beast Games: World Champions before Episodes 6 and 7 drop on Prime Video on December 30, 2026. Review every twist from Episodes 1–5, the 22 remaining players, and who holds the biggest cash advantages.',
    type: 'article',
    url: ARTICLE_URL,
    siteName: 'Objective Wire',
    authors: ['Jack Sterling'],
    publishedTime: '2026-12-28T23:30:00Z',
    modifiedTime: '2026-12-28T23:30:00Z',
    section: 'Creators',
    tags: ['Beast Games', 'MrBeast', 'Prime Video', 'Season 3', 'Recap', 'Standings'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Beast Games Season 3 Episodes 1-5 recap and Top 22 remaining contestants',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Who Is Left in Beast Games Season 3? Full Recap, Cash Leaders, and Preview for Last Ship Standing',
    description:
      'From 196 nations down to 22 players inside Beast City: review Episodes 1–5, cash leaders, and what comes next on Dec. 30.',
    images: [OG_IMAGE],
  },
};

export default function BeastGamesSeason3Ep1To5RecapPage() {
  return (
    <>
      <NewsArticleSchema
        title="Beast Games Season 3 (Ep. 1–5) Recap & Top 22 Standings: Everything to Know Before Dec. 30’s Episodes 6 & 7"
        description="Catch up on Beast Games: World Champions before Episodes 6 and 7 drop on Prime Video on December 30, 2026. Review every twist from Episodes 1–5, the 22 remaining players, and who holds the biggest cash advantages."
        author="Jack Sterling"
        authorUrl="https://www.objectivewire.org/authors/jack-sterling"
        publishedTime="2026-12-28T23:30:00Z"
        modifiedTime="2026-12-28T23:30:00Z"
        articleUrl={ARTICLE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Creators"
        keywords={[
          'Beast Games Season 3 Episodes 1-5 recap',
          'Beast Games World Champions Top 22 remaining',
          'Beast Games Season 3 Last Ship Standing',
          'One Drop From Elimination',
        ]}
      />

      <NewsArticle
        title="Beast Games Season 3 (Ep. 1–5) Recap & Standings: Getting Ready for December 30’s Double Episode Drop"
        subtitle="Starting with competitors representing 196 nations vying for the $5,000,000 grand prize, Beast Games: World Champions has already slashed the field to 22 players inside Beast City ahead of Wednesday’s Episodes 6 and 7 drop on Prime Video."
        category="Creators"
        categoryColor="orange"
        topicTag="entertainment"
        publishDate="December 28, 2026"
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
          { name: 'Ep. 1–5 Recap & Standings', item: SLUG },
        ]}
        keyTakeaways={[
          'Prime Video drops Episode 6 ("Last Ship Standing") and Episode 7 ("One Drop From Elimination") on Wednesday, December 30, 2026.',
          'From 196 nations at launch, Elimination City’s final purge and the returning Cube Challenge narrowed the remaining field to 22 contestants inside Beast City.',
          'Top tradeable bankrolls heading into Episode 6 belong to Jafaniah ($250K), George ($125K Lamborghini + compounding survival pot), Franko ($125K Lamborghini), Agustina (share of $400K Car Soccer cash), and Natayoh ($100K).',
          'With Elimination City permanently closed, every elimination from Episode 6 onward is final ahead of the Jan. 6 semifinals and Jan. 13 finale.',
        ]}
        keyTakeawaysColor="orange"
        faqItems={[
          {
            question: 'How many players are left in Beast Games Season 3 heading into Episode 6?',
            answer:
              'Twenty-two players remain inside Beast City after 10 comeback contestants returned from Elimination City and the Cube Challenge eliminated 11 players in Episode 5.',
          },
          {
            question: 'When do Beast Games Season 3 Episodes 6 and 7 release?',
            answer:
              'Episode 6 ("Last Ship Standing") and Episode 7 ("One Drop From Elimination") release together on Prime Video on Wednesday, December 30, 2026.',
          },
        ]}
        tags={['Beast Games', 'MrBeast', 'Prime Video', 'Season 3', 'Recap', 'Standings']}
        slug="beast-games-season-3-episodes-1-5-recap-top-22-standings"
        url={ARTICLE_URL}
        thumbnail={{
          src: OG_IMAGE,
          alt: 'Beast Games Season 3 Episodes 1-5 recap and Top 22 remaining contestants',
        }}
        sidebarMedia={[
          {
            type: 'youtube',
            title: 'Beast Games Season 3 Episodes 1-3 Recap & Review',
            url: 'https://www.youtube.com/watch?v=ckdBWh9iNCU',
            source: 'YouTube Recap',
          },
          {
            type: 'link',
            title: 'Dexerto: Beast Games Season 3 Results, Winners, and Eliminations So Far',
            url: 'https://www.dexerto.com/tv-movies/beast-games-season-3-results-winners-eliminations-3437155/',
            source: 'Dexerto',
          },
          {
            type: 'link',
            title: "Reality Tally: Beast Games Season 3 — Who's Left (Top 22) & Rankings",
            url: 'https://realitytally.com/beast-games/season-3/',
            source: 'Reality Tally',
          },
          {
            type: 'link',
            title: 'TV Guide: Beast Games Season 3 Episode Guide & Air Dates',
            url: 'https://www.tvguide.com/tvshows/beast-games/episodes-season-3/1060523181/',
            source: 'TV Guide',
          },
        ]}
      >
        <p className="lead font-medium text-lg text-gray-800">
          After two explosive weeks of global alliances, massive bribes, and brutal betrayals, <Link href="/creator/beast-games-season-3-release-date-prize-players" className="text-amber-700 font-semibold hover:underline">Beast Games Season 3 (World Champions)</Link> is heading into its next major turning point.
        </p>

        <p>
          On <strong>Wednesday, December 30, 2026</strong>, Prime Video will drop two new episodes—<strong>Episode 6 (&ldquo;Last Ship Standing&rdquo;)</strong> and <strong>Episode 7 (&ldquo;One Drop From Elimination&rdquo;)</strong>. Starting with competitors representing 196 nations vying for the $5,000,000 grand prize, the field has already been slashed down to just <strong>22 players</strong> inside Beast City.
        </p>

        <div className="my-8 rounded-xl border border-amber-200 bg-amber-50/50 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-amber-900 mb-3">
            Beast Games Season 3 Quick Intel Grid
          </h3>
          <pre className="font-mono text-xs sm:text-sm text-gray-800 overflow-x-auto whitespace-pre leading-relaxed">
{`BEAST GAMES SEASON 3 QUICK INTEL GRID
├── Next Episodes        │ Ep. 6 ("Last Ship Standing") & Ep. 7 ("One Drop From Elimination")
├── Release Date         │ Wednesday, December 30, 2026 (Amazon Prime Video)
├── Remaining Field      │ 22 players left in Beast City (Elimination City closed)
├── Grand Prize          │ $5,000,000 (plus millions in side cash & luxury prizes)
├── Top Bankrolls Left   │ Jafaniah ($250K), George ($125K + doubling pot), Franko ($125K)
└── Following Drop       │ Episodes 8 & 9 release Wednesday, January 6, 2027`}
          </pre>
        </div>

        <h2>Episodes 1–3 Recap: From 196 Nations to Three Captains</h2>
        <ul>
          <li>
            <strong>Opening Chaos &amp; Elimination City (Ep. 1–2):</strong> The season opened with high-stakes eliminations in Air Hockey and a World Map Puzzle that immediately sent half the field underground to Elimination City, a secret second-chance arena. Back in the main Colosseum, players faced life-sized Rock, Paper, Scissors, high-altitude Gladiator duels, and Trapdoor Chess—featuring special guest Grandmaster Magnus Carlsen—narrowing Beast City down to 48 players divided into three teams: Unbribables, All Stars, and Gondwana.
          </li>
          <li>
            <strong>The Price of Power (Ep. 3):</strong> Each team selected a captain for the Pyramid of Fire—George (Georgia) for the Unbribables, Turbo (Turkey) for All Stars, and Andreas (Papua New Guinea) for Gondwana. George eliminated the most players (10), unlocking a compounding $15,825 prize that doubles after every game he survives, up to $1 million. Andreas eliminated the fewest (5) and was penalized by being barred from winning any side money outside the final $5 million grand prize.
          </li>
        </ul>

        <h2>Episodes 4–5 Recap: The Golden Games, Comebacks, and the Cube</h2>
        <p>
          <strong>The Golden Games (Ep. 4):</strong> With sprint legend Usain Bolt making a guest appearance, Episode 4 shifted to tradeable cash and luxury prizes across three showcase events:
        </p>
        <ul>
          <li>
            <strong>Don&apos;t Touch the Lava:</strong> Jafaniah (Myanmar) took $250,000, Natayoh (Timor-Leste) took $100,000, and Daniel (Finland) took $50,000.
          </li>
          <li>
            <strong>Giant-Sized Curling:</strong> George (Georgia) and Franko (Slovenia) won two Lamborghinis ($125,000 each); Kemel (Kyrgyzstan) and Taú (Tonga) won Polaris Slingshots ($50,000 each); and Taji (Cook Islands) and Maki (American Samoa) won a motorcycle with sidecar ($50,000).
          </li>
          <li>
            <strong>Car Football/Soccer:</strong> Agustina (Uruguay), Murad (Azerbaijan), Hari (Nepal), and Kanya (Cambodia) split $400,000 in tradeable cash.
          </li>
        </ul>
        <p>
          <strong>Elimination City Finale &amp; The Cube Returns (Ep. 5):</strong> Underground, players survived Operation, Trapdoor Sprint, Straightjacket Escape, and a brutal eating challenge before a nearly 9-hour Flag Platform endurance test sent 10 comeback players back into Beast City—pushing the roster to 34. The reunion didn&apos;t last long: the notorious Cube Challenge returned, pitting small groups against each other with persuasion and accumulated bribes, eliminating 11 players (including fan favorites like Murad, Maki, and Chelsea) and leaving 22 contestants alive.
        </p>

        <h2>Season 3 Standings: The Top 22 Remaining Players</h2>
        <p>
          Heading into Episode 6, 22 nations remain in contention for the $5 million title:
        </p>

        <div className="my-8 not-prose overflow-x-auto rounded-xl border border-amber-200 shadow-sm">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-amber-600 text-white">
                <th className="px-4 py-3 text-left font-bold">Remaining Contestants (A–L)</th>
                <th className="px-4 py-3 text-left font-bold">Remaining Contestants (M–Z)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-100 bg-white">
              <tr><td className="px-4 py-2 text-gray-800">Agustina (Uruguay)</td><td className="px-4 py-2 text-gray-800">Jafaniah (Myanmar)</td></tr>
              <tr><td className="px-4 py-2 text-gray-800">Aminah (Palestine)</td><td className="px-4 py-2 text-gray-800">Kemel (Kyrgyzstan)</td></tr>
              <tr><td className="px-4 py-2 text-gray-800">Andreas (Papua New Guinea)</td><td className="px-4 py-2 text-gray-800">Mussa (United Arab Emirates)</td></tr>
              <tr><td className="px-4 py-2 text-gray-800">Asaf (Israel)</td><td className="px-4 py-2 text-gray-800">Natayoh (Timor-Leste)</td></tr>
              <tr><td className="px-4 py-2 text-gray-800">Barab (Marshall Islands)</td><td className="px-4 py-2 text-gray-800">Rick (Australia)</td></tr>
              <tr><td className="px-4 py-2 text-gray-800">Catherine (Chinese Taipei)</td><td className="px-4 py-2 text-gray-800">Sonia (Sierra Leone)</td></tr>
              <tr><td className="px-4 py-2 text-gray-800">Daniel (Finland)</td><td className="px-4 py-2 text-gray-800">Susana (Mexico)</td></tr>
              <tr><td className="px-4 py-2 text-gray-800">Edelate (Cameroon)</td><td className="px-4 py-2 text-gray-800">Taji (Cook Islands)</td></tr>
              <tr><td className="px-4 py-2 text-gray-800">Enikő (Hungary)</td><td className="px-4 py-2 text-gray-800">Taú (Tonga)</td></tr>
              <tr><td className="px-4 py-2 text-gray-800">Enoch (Uganda)</td><td className="px-4 py-2 text-gray-400">—</td></tr>
              <tr><td className="px-4 py-2 text-gray-800">Franko (Slovenia)</td><td className="px-4 py-2 text-gray-400">—</td></tr>
              <tr><td className="px-4 py-2 text-gray-800">George (Georgia)</td><td className="px-4 py-2 text-gray-400">—</td></tr>
              <tr><td className="px-4 py-2 text-gray-800">Henna (Syria)</td><td className="px-4 py-2 text-gray-400">—</td></tr>
            </tbody>
          </table>
        </div>

        <p><strong>Key Frontrunners to Watch:</strong></p>
        <ul>
          <li>
            <strong>Biggest Bankrolls &amp; Leverage:</strong> Jafaniah ($250K from Lava), George (a $125K Lamborghini plus his doubling survival pot), Franko ($125K Lamborghini), Agustina (share of $400K Car Soccer cash), and Natayoh ($100K) enter Episode 6 with major tradeable leverage if bribes return.
          </li>
          <li>
            <strong>Fan-Momentum Leaders:</strong> According to audience tracking on Reality Tally, Aminah (Palestine) and Susana (Mexico) are leading social momentum among the remaining 22 heading into Week 3.
          </li>
        </ul>

        <h2>What to Expect on December 30 (Episodes 6 &amp; 7)</h2>
        <p>
          With Elimination City officially closed after its 20-player final purge, every elimination from here on out is permanent. Prime Video&apos;s December 30 double drop features Episode 6 (&ldquo;Last Ship Standing&rdquo;) and Episode 7 (&ldquo;One Drop From Elimination&rdquo;), setting up the sprint toward January 6&apos;s final stretch (&ldquo;Split $1,000,000 or Steal It All?&rdquo; and &ldquo;Bribe Your Way to Rome&rdquo;). Expect alliances forged during the Golden Games—and the massive cash stashes still sitting in players&apos; pockets—to become prime targets.
        </p>

        <h2>Verifiable Sources &amp; Further Reading</h2>
        <ul>
          <li>
            Dexerto:{' '}
            <a href="https://www.dexerto.com/tv-movies/beast-games-season-3-results-winners-eliminations-3437155/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Beast Games Season 3 Results, Winners, and Eliminations So Far
            </a>
          </li>
          <li>
            Reality Tally:{' '}
            <a href="https://realitytally.com/beast-games/season-3/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Beast Games Season 3: Who&apos;s Left (Top 22) &amp; Contestant Rankings
            </a>
          </li>
          <li>
            TV Guide:{' '}
            <a href="https://www.tvguide.com/tvshows/beast-games/episodes-season-3/1060523181/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Beast Games Season 3 Episode Guide &amp; Air Dates
            </a>
          </li>
          <li>
            Rotten Tomatoes:{' '}
            <a href="https://www.rottentomatoes.com/tv/beast_games/s03" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Beast Games: Season 3 Official Episode Summaries
            </a>
          </li>
        </ul>
      </NewsArticle>
    </>
  );
}

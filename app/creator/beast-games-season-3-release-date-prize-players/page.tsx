import type { Metadata } from 'next';
import { NewsArticle } from '@/components/articles/NewsArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/creator/beast-games-season-3-release-date-prize-players';
const ARTICLE_URL = `https://www.objectivewire.com${SLUG}`;
const OG_IMAGE = '/thumbnails/creator-beast-games-season-3-release-date-prize-players.jpg';

export const metadata: Metadata = {
  title: 'Beast Games Season 3 Drops Next Week: Prize Money, 196-Player Format, & Premiere Date',
  description:
    'Beast Games: World Champions (Season 3) premieres Wednesday, December 16, 2026 on Prime Video. Get the exact prize money, 196-player format, episode rollout, and Roman Colosseum reveal.',
  keywords: [
    'Beast Games Season 3 release date prize money players',
    'Beast Games World Champions December 16 2026',
    'MrBeast Beast Games 196 players $5 million',
    'Beast Games Roman Colosseum video',
    'Jeff Allen Beast Games Season 3 co-host',
    'Prime Video Beast Games Season 3 schedule',
  ],
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    title: 'Beast Games Season 3 Drops Next Week: Prize Money, 196-Player Format, & Premiere Date',
    description:
      'Beast Games: World Champions (Season 3) premieres Wednesday, December 16, 2026 on Prime Video. Get the exact prize money, 196-player format, episode rollout, and Roman Colosseum reveal.',
    type: 'article',
    url: ARTICLE_URL,
    siteName: 'Objective Wire',
    authors: ['Jack Sterling'],
    publishedTime: '2026-12-10T22:00:00Z',
    modifiedTime: '2026-12-10T22:00:00Z',
    section: 'Creators',
    tags: ['Beast Games', 'MrBeast', 'Prime Video', 'Season 3', 'Jeff Allen', 'Roman Colosseum'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Beast Games Season 3 World Champions 196 players $5M prize and Roman Colosseum',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Beast Games: World Champions Premiere Guide: $5M Prize, 196 Nations, & Roman Colosseum Twist',
    description:
      'Beast Games Season 3 premieres Dec. 16 on Prime Video with 196 national representatives competing for $5,000,000.',
    images: [OG_IMAGE],
  },
};

export default function BeastGamesSeason3GuidePage() {
  return (
    <>
      <NewsArticleSchema
        title="Beast Games Season 3 Drops Next Week: Prize Money, 196-Player Format, & Premiere Date"
        description="Beast Games: World Champions (Season 3) premieres Wednesday, December 16, 2026 on Prime Video. Get the exact prize money, 196-player format, episode rollout, and Roman Colosseum reveal."
        author="Jack Sterling"
        authorUrl="https://www.objectivewire.org/authors/jack-sterling"
        publishedTime="2026-12-10T22:00:00Z"
        modifiedTime="2026-12-10T22:00:00Z"
        articleUrl={ARTICLE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Creators"
        keywords={[
          'Beast Games Season 3 release date prize money players',
          'Beast Games World Champions December 16 2026',
          'MrBeast Beast Games 196 players $5 million',
          'Jeff Allen Beast Games Season 3 co-host',
        ]}
      />

      <NewsArticle
        title="196 Players, $5 Million, and the Roman Colosseum: Everything to Know Before Beast Games Season 3 Drops"
        subtitle="Jimmy 'MrBeast' Donaldson’s Prime Video competition juggernaut returns Wednesday, December 16, 2026 as Beast Games: World Champions—featuring 196 national representatives, co-host Jeff Allen, and challenges filmed inside Rome’s Colosseum."
        category="Creators"
        categoryColor="orange"
        topicTag="entertainment"
        publishDate="December 10, 2026"
        readTime="5 min read"
        author={{
          name: 'Jack Sterling',
          role: 'Entertainment & Culture Reporter, Objective Wire',
          authorSlug: 'jack-sterling',
        }}
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Creators', item: '/creator' },
          { name: 'Beast Games Season 3 Guide', item: SLUG },
        ]}
        keyTakeaways={[
          'Beast Games: World Champions (Season 3) premieres Wednesday, December 16, 2026 exclusively on Prime Video with a three-episode launch.',
          'The grand prize is $5,000,000 USD winner-take-all, alongside mid-game self-elimination bribes and alliance buyouts.',
          '196 competitors represent 196 countries (one per nation), joined by Season 1 $10M winner Jeff Allen returning as co-host.',
          'Jimmy "MrBeast" Donaldson confirmed Season 3 filmed inside Rome’s Colosseum, with all 10 episodes rolling out across five Wednesdays through the Jan. 13, 2027 finale.',
        ]}
        keyTakeawaysColor="orange"
        faqItems={[
          {
            question: 'When does Beast Games Season 3 come out?',
            answer:
              'Beast Games: World Champions premieres Wednesday, December 16, 2026 on Prime Video with its first three episodes, followed by two episodes every Wednesday until the Episode 10 finale on January 13, 2027.',
          },
          {
            question: 'How much is the Beast Games Season 3 prize money?',
            answer:
              'The grand prize is $5,000,000 USD for the single World Champion, plus mid-game cash bribes and buyout temptations.',
          },
        ]}
        tags={['Beast Games', 'MrBeast', 'Prime Video', 'Season 3', 'Jeff Allen', 'Roman Colosseum']}
        slug="beast-games-season-3-release-date-prize-players"
        url={ARTICLE_URL}
        thumbnail={{
          src: OG_IMAGE,
          alt: 'Beast Games Season 3 World Champions 196 players $5M prize and Roman Colosseum',
        }}
        sidebarMedia={[
          {
            type: 'link',
            title: 'Prime Video Official Series Page: Beast Games Season 3',
            url: 'https://www.primevideo.com/detail/0P3CYGEBRJPVPXCBTT883N9SV8',
            source: 'Prime Video',
          },
          {
            type: 'link',
            title: 'Amazon MGM Studios: Beast Games: World Champions Official Trailer & Release Schedule',
            url: 'https://press.amazonmgmstudios.com/us/en/press-release/the-battle-for-5-million-goes-global-prime-video-r',
            source: 'Amazon MGM Studios',
          },
          {
            type: 'link',
            title: "MrBeast Brings $5M 'Beast Games' Showdown to Rome's Colosseum After 1,500 Years",
            url: 'https://sports.ndtv.com/us/us-streamers/mrbeast-brings-5-million-beast-games-showdown-to-rome-s-colosseum-after-1-500-years-of-silence-12444266',
            source: 'NDTV Sports',
          },
        ]}
      >
        <p className="lead font-medium text-lg text-gray-800">
          <strong>LOS ANGELES</strong> — With less than a week until launch, <strong>Jimmy &ldquo;MrBeast&rdquo; Donaldson</strong> is gearing up to roll out the third installment of his Prime Video competition juggernaut, <strong>Beast Games: World Champions</strong>, arriving <strong>Wednesday, December 16, 2026</strong>.
        </p>

        <p>
          Just ahead of the premiere, Donaldson set social media abuzz on December 9 by sharing footage from inside Rome&apos;s iconic Colosseum—revealing that production rented out the ancient amphitheater for Season 3 challenges with the caption, <em>&ldquo;For 1,500 years nobody played games here. UNTIL NOW.&rdquo;</em>
        </p>

        <h2>Season 3 Quick-Fact Ledger: Prize, Players &amp; Premiere</h2>
        <p>
          Unlike Season 1 (which started with 1,000 contestants) or Season 2 (which pitted 200 players in a strength-versus-intelligence battle), Season 3 streamlines the roster to <strong>196 competitors</strong>—with every player representing a different country on Earth.
        </p>

        <div className="my-8 rounded-xl border border-amber-200 bg-amber-50/50 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-amber-900 mb-3">
            Beast Games: World Champions (Season 3) Overview
          </h3>
          <pre className="font-mono text-xs sm:text-sm text-gray-800 overflow-x-auto whitespace-pre leading-relaxed">
{`BEAST GAMES: WORLD CHAMPIONS (SEASON 3) OVERVIEW
├── Premiere Date           │ Wednesday, December 16, 2026 (Exclusively on Prime Video)
├── Launch Drop             │ First 3 episodes Dec. 16, then 2 episodes weekly until Jan. 13, 2027 finale
├── Grand Prize Money       │ $5,000,000 USD (Single World Champion winner-take-all)
├── Total Players & Premise │ 196 players — 1 national representative per country (strength, skill, strategy, bribes)
├── Hosts & Co-Stars        │ Jimmy "MrBeast" Donaldson (Host/EP) & Season 1 Champion Jeff Allen (Co-Host)
└── Headline Filming Venues │ The Roman Colosseum (Rome, Italy), packed stadium arenas, and custom Beast sets`}
          </pre>
        </div>

        <h2>1. How Much Is the Prize Money?</h2>
        <p>
          The grand prize for <em>Beast Games: World Champions</em> is <strong>$5,000,000 USD</strong>, awarded to the single competitor who outlasts the rest of the global field to be crowned the Beast Games World Champion.
        </p>
        <p>
          As in previous seasons, players will also face mid-game cash temptations—including self-elimination bribes and high-stakes alliance buyouts—that test whether contestants will take guaranteed money early or risk everything for the $5 million payday.
        </p>

        <h2>2. Who Is Playing &amp; What Is the Season 3 Premise?</h2>
        <p>
          Season 3 shifts the franchise into a global, Olympics-style format built around national pride and cross-border alliances:
        </p>
        <p className="font-mono text-xs sm:text-sm bg-gray-100 rounded-lg px-4 py-3 text-gray-800">
          <strong>Season 3 Competition Structure:</strong> [196 National Representatives (1 Per Country)] ➔ [Strength, Skill &amp; Strategy Challenges] ➔ [Cash Bribes &amp; Continental Betrayals] ➔ [1 World Champion ($5M)]
        </p>
        <ul>
          <li>
            <strong>196 Players Representing 196 Nations:</strong> Every contestant represents their home country (open to applicants 18 and older with valid international travel documentation, with fan voting helping select several national representatives). Instead of anonymous crowds, every elimination removes an entire nation from contention.
          </li>
          <li>
            <strong>Strength, Skill, Strategy &amp; Sabotage:</strong> Players compete across physical endurance tests, precision skill trials, and psychological social rounds where shifting alliances and betrayals dictate who advances.
          </li>
          <li>
            <strong>Jeff Allen Returns as Co-Host:</strong> Season 1&apos;s $10 million winner <strong>Jeffrey Randall Allen</strong> returns to the series in a new role—joining Donaldson on screen as co-host alongside regular Beast crew members including Nolan Hansen and Darius Davis.
          </li>
          <li>
            <strong>Games Inside the Roman Colosseum:</strong> Beyond stadium challenges filled with tens of thousands of spectators, Donaldson confirmed that Season 3 filmed inside the Roman Colosseum in Italy, bringing large-scale competition games back to the historic arena for the first time in roughly 1,500 years.
          </li>
        </ul>

        <h2>3. When Does the First Episode Come Out? (Full Release Schedule)</h2>
        <p>
          Prime Video is releasing all 10 episodes across five consecutive Wednesdays, launching with a three-episode premiere binge before switching to weekly double drops:
        </p>

        <div className="my-8 not-prose overflow-x-auto rounded-xl border border-amber-200 shadow-sm">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-amber-600 text-white">
                <th className="px-4 py-3 text-left font-bold">Release Date</th>
                <th className="px-4 py-3 text-left font-bold">Episodes Available</th>
                <th className="px-4 py-3 text-left font-bold">Broadcast Window</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-100 bg-white">
              <tr>
                <td className="px-4 py-3 font-semibold text-gray-900">Wednesday, Dec. 16, 2026</td>
                <td className="px-4 py-3 font-medium text-gray-800">Episodes 1, 2 &amp; 3</td>
                <td className="px-4 py-3 text-gray-700">Three-episode global premiere on Prime Video</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-gray-900">Wednesday, Dec. 23, 2026</td>
                <td className="px-4 py-3 font-medium text-gray-800">Episodes 4 &amp; 5</td>
                <td className="px-4 py-3 text-gray-700">Weekly double-episode drop</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-gray-900">Wednesday, Dec. 30, 2026</td>
                <td className="px-4 py-3 font-medium text-gray-800">Episodes 6 &amp; 7</td>
                <td className="px-4 py-3 text-gray-700">Weekly double-episode drop</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-gray-900">Wednesday, Jan. 6, 2027</td>
                <td className="px-4 py-3 font-medium text-gray-800">Episodes 8 &amp; 9</td>
                <td className="px-4 py-3 text-gray-700">Semifinal double-episode drop</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-gray-900">Wednesday, Jan. 13, 2027</td>
                <td className="px-4 py-3 font-medium text-gray-800">Episode 10</td>
                <td className="px-4 py-3 font-semibold text-amber-800">Season 3 Grand Finale ($5M winner crowned)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Verifiable Sources &amp; Further Reading</h2>
        <ul>
          <li>
            Prime Video Official Series Page:{' '}
            <a href="https://www.primevideo.com/detail/0P3CYGEBRJPVPXCBTT883N9SV8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Beast Games — Season 3 on Prime Video
            </a>
          </li>
          <li>
            Amazon MGM Studios Press Release:{' '}
            <a href="https://press.amazonmgmstudios.com/us/en/press-release/the-battle-for-5-million-goes-global-prime-video-r" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Beast Games: World Champions Official Trailer &amp; Release Schedule
            </a>
          </li>
          <li>
            Roman Colosseum Reveal Coverage:{' '}
            <a href="https://sports.ndtv.com/us/us-streamers/mrbeast-brings-5-million-beast-games-showdown-to-rome-s-colosseum-after-1-500-years-of-silence-12444266" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              NDTV Sports: MrBeast Brings $5 Million &apos;Beast Games&apos; Showdown to Rome&apos;s Colosseum After 1,500 Years
            </a>
          </li>
        </ul>
      </NewsArticle>
    </>
  );
}

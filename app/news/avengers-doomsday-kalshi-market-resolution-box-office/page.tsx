import type { Metadata } from 'next';
import Link from 'next/link';
import { NewsArticle } from '@/components/articles/NewsArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/news/avengers-doomsday-kalshi-market-resolution-box-office';
const ARTICLE_URL = `https://www.objectivewire.com${SLUG}`;
const OG_IMAGE = '/thumbnails/news-avengers-doomsday-kalshi-market-resolution-box-office.jpg';

export const metadata: Metadata = {
  title: 'Avengers: Doomsday Prediction Market Resolution: Final Kalshi Cast & Rotten Tomatoes Payouts and Latest Box Office Totals',
  description:
    'After nearly $50M in Kalshi volume, Avengers: Doomsday’s Rotten Tomatoes (kxrt-ave) and Cast (kxroleinproductiondoomsday) markets have officially settled. Here are the final resolutions and latest box office totals.',
  keywords: [
    'Avengers Doomsday Kalshi market resolution box office',
    'Kalshi kxrt-ave 40% Rotten Tomatoes',
    'Kalshi kxroleinproductiondoomsday cast resolution',
    'Avengers Doomsday box office total 1.59 billion',
    'Polymarket Avengers Doomsday $400M opening',
    'Avengers Doomsday second weekend drop',
  ],
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    title: 'Avengers: Doomsday Prediction Market Resolution: Final Kalshi Cast & Rotten Tomatoes Payouts and Latest Box Office Totals',
    description:
      'After nearly $50M in Kalshi volume, Avengers: Doomsday’s Rotten Tomatoes (kxrt-ave) and Cast (kxroleinproductiondoomsday) markets have officially settled. Here are the final resolutions and latest box office totals.',
    type: 'article',
    url: ARTICLE_URL,
    siteName: 'Objective Wire',
    authors: ['Jack Sterling'],
    publishedTime: '2026-12-29T19:50:00Z',
    modifiedTime: '2026-12-29T19:50:00Z',
    section: 'Entertainment',
    tags: ['Avengers: Doomsday', 'Kalshi', 'Polymarket', 'Box Office', 'Rotten Tomatoes', 'Marvel Studios'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Avengers: Doomsday Kalshi prediction market resolution and $1.59 billion worldwide box office totals',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '$50 Million in Chaos: How Avengers: Doomsday Settled Kalshi’s Markets—And Crossed $1.59 Billion Anyway',
    description:
      'Kalshi’s kxrt-ave settled at 40% on $39.63M volume, key cast contracts paid out Yes, and Avengers: Doomsday hit $1.59B worldwide through Dec. 28.',
    images: [OG_IMAGE],
  },
};

export default function AvengersDoomsdayKalshiResolutionBoxOfficePage() {
  return (
    <>
      <NewsArticleSchema
        title="Avengers: Doomsday Prediction Market Resolution: Final Kalshi Cast & Rotten Tomatoes Payouts and Latest Box Office Totals"
        description="After nearly $50M in Kalshi volume, Avengers: Doomsday’s Rotten Tomatoes (kxrt-ave) and Cast (kxroleinproductiondoomsday) markets have officially settled. Here are the final resolutions and latest box office totals."
        author="Jack Sterling"
        authorUrl="https://www.objectivewire.org/authors/jack-sterling"
        publishedTime="2026-12-29T19:50:00Z"
        modifiedTime="2026-12-29T19:50:00Z"
        articleUrl={ARTICLE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Entertainment"
        keywords={[
          'Avengers Doomsday Kalshi market resolution box office',
          'Kalshi kxrt-ave 40% Rotten Tomatoes',
          'Kalshi kxroleinproductiondoomsday cast resolution',
          'Avengers Doomsday box office total 1.59 billion',
          'Polymarket Avengers Doomsday $400M opening',
        ]}
      />

      <NewsArticle
        title="Avengers: Doomsday Prediction Market Resolution: Final Kalshi Payouts and Latest Box Office Totals"
        subtitle="After nearly $50 million in Kalshi trading volume across Rotten Tomatoes and cameo markets, the final settlements are locked in—even as Marvel’s lowest-rated film surges to $1.59 billion worldwide."
        category="Entertainment"
        categoryColor="purple"
        topicTag="entertainment"
        publishDate="December 29, 2026"
        readTime="4 min read"
        author={{
          name: 'Jack Sterling',
          role: 'Entertainment & Culture Reporter, Objective Wire',
          authorSlug: 'jack-sterling',
        }}
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'News', item: '/news' },
          { name: 'Avengers: Doomsday Market Meltdown', item: '/news/avengers-doomsday-prediction-market-meltdown-kalshi-polymarket' },
          { name: 'Final Resolutions & Box Office', item: SLUG },
        ]}
        keyTakeaways={[
          'Kalshi’s Rotten Tomatoes contract (kxrt-ave) closed on Dec. 21 at 10:00 a.m. ET with an official score of 40% across $39.63M in volume—settling Above 38% and Above 39% as Yes while wiping out Above 40% and higher.',
          'On Kalshi’s ~$9.8M cast market (kxroleinproductiondoomsday), Benedict Cumberbatch (Doctor Strange), Benedict Wong (Wong), and Brie Larson (Captain Marvel) all settled Yes, while rumored Spider-Man and America Chavez cameos faded.',
          'Polymarket’s $400M+ domestic opening market settled No after Doomsday opened to a record $365.3M domestically ($977.55M global), edging out Avengers: Endgame ($357.1M).',
          'Despite a 68% second-weekend drop ($118M over Christmas), a $21.2M second Monday pushed Avengers: Doomsday to $658.4M domestic, $933.4M international, and $1.59B worldwide through Dec. 28.',
        ]}
        keyTakeawaysColor="purple"
        faqItems={[
          {
            question: 'What score did Kalshi’s Avengers: Doomsday Rotten Tomatoes market (kxrt-ave) settle at?',
            answer:
              'Kalshi’s kxrt-ave market closed at 10:00 a.m. ET on December 21, 2026 at an official Rotten Tomatoes score of 40% and paid out at 10:59 a.m. ET, settling Above 38% and Above 39% as Yes and Above 40% and higher as No.',
          },
          {
            question: 'Which cast contracts settled Yes on Kalshi’s kxroleinproductiondoomsday market?',
            answer:
              'Following the December 18 theatrical release, Benedict Cumberbatch (Doctor Strange), Benedict Wong (Wong), and Brie Larson (Captain Marvel) all officially settled Yes, while rumored cameos for Tom Holland, Andrew Garfield, and Xochitl Gomez did not materialize.',
          },
          {
            question: 'How much has Avengers: Doomsday made at the box office so far?',
            answer:
              'Through Monday, December 28, 2026, Avengers: Doomsday has grossed $658.4 million domestically and $933.4 million internationally for a $1.59 billion worldwide total—surpassing the original 2012 The Avengers ($1.52B).',
          },
        ]}
        tags={['Avengers: Doomsday', 'Kalshi', 'Polymarket', 'Box Office', 'Rotten Tomatoes', 'Marvel Studios']}
        slug="avengers-doomsday-kalshi-market-resolution-box-office"
        url={ARTICLE_URL}
        thumbnail={{
          src: OG_IMAGE,
          alt: 'Avengers: Doomsday Kalshi prediction market resolution and $1.59 billion worldwide box office totals',
        }}
        sidebarMedia={[
          {
            type: 'link',
            title: 'Objective Wire: Avengers: Doomsday Prediction Market Meltdown (Initial Report)',
            url: 'https://www.objectivewire.com/news/avengers-doomsday-prediction-market-meltdown-kalshi-polymarket',
            source: 'Objective Wire',
          },
          {
            type: 'link',
            title: 'Kalshi: Avengers: Doomsday Rotten Tomatoes Score (kxrt-ave) Final Settlement',
            url: 'https://kalshi.com/markets/kxrt/rotten-tomatoes-scores/kxrt-ave',
            source: 'Kalshi',
          },
          {
            type: 'link',
            title: 'Kalshi: Avengers: Doomsday Cast Odds & Resolutions (kxroleinproductiondoomsday)',
            url: 'https://kalshi.com/markets/kxroleinproductiondoomsday/kxroleinproductiondoomsday/kxroleinproductiondoomsday',
            source: 'Kalshi',
          },
          {
            type: 'link',
            title: 'The Numbers: Avengers: Doomsday (2026) — Box Office & Financial Information',
            url: 'https://www.the-numbers.com/movie/Avengers-Doomsday-(2026)',
            source: 'The Numbers',
          },
          {
            type: 'link',
            title: 'Action Network: Avengers: Doomsday Box Office Results & Polymarket Odds',
            url: 'https://www.actionnetwork.com/entertainment/avengers-doomsday-box-office-polymarket-predictions',
            source: 'Action Network',
          },
        ]}
      >
        <p className="lead font-medium text-lg text-gray-800">
          What was supposed to be a routine blockbuster forecast turned into one of the most volatile entertainment trading events of 2026. Across Kalshi and Polymarket, tens of millions of dollars collided with historic critical backlash, cameo rulebook disputes, and a record-shattering—yet expectation-missing—theatrical run for Marvel Studios&apos; <strong><em>Avengers: Doomsday</em></strong>.
        </p>

        <p>
          Following our initial coverage of the <Link href="/news/avengers-doomsday-prediction-market-meltdown-kalshi-polymarket" className="text-purple-700 font-semibold hover:underline">Avengers: Doomsday prediction market meltdown</Link>, the December 21 Rotten Tomatoes cutoff is now in the rearview mirror and the film&apos;s second weekend is officially in the books. Here is how Kalshi&apos;s flagship <em>Doomsday</em> contracts resolved and where the box office totals stand heading into New Year&apos;s Eve.
        </p>

        <h2>1. Rotten Tomatoes Market (kxrt-ave): Final Settlement at 40%</h2>
        <p>
          The heaviest losses hit Kalshi&apos;s Rotten Tomatoes contract (<code>kxrt-ave</code>), which drew a staggering <strong>$39.63 million</strong> in trading volume. Ahead of the December 15 review embargo, traders priced <em>Doomsday</em> like a standard MCU tentpole—giving &ldquo;Above 60%&rdquo; roughly 90% implied probability.
        </p>
        <p>
          Instead, the film suffered a historic critical collapse, debuting near 50% and sliding to 39% by Saturday, December 19—making it the lowest-rated film in MCU history and the first <em>Avengers</em> title to be labeled Rotten.
        </p>
        <ul>
          <li>
            <strong>Final Cutoff &amp; Settlement:</strong> When the market closed on <strong>December 21, 2026, at 10:00 a.m. ET</strong>, Rotten Tomatoes recorded an official score of <strong>40%</strong>, with Kalshi paying out at 10:59 a.m. ET.
          </li>
          <li>
            <strong>Who Won:</strong> Contracts for <strong>Above 38%</strong> and <strong>Above 39%</strong> settled <strong>Yes</strong>, while <strong>Above 40%</strong> and every higher threshold wiped out bullish traders.
          </li>
        </ul>

        <h2>2. Cast &amp; Cameo Market (kxroleinproductiondoomsday): $9.8M in Volume</h2>
        <p>
          Kalshi&apos;s cast market (<code>kxroleinproductiondoomsday</code>)—which tracked roughly <strong>$9.6M to $9.8M</strong> in volume—faced intense scrutiny over cameo definitions and pre-release leaks.
        </p>
        <p>
          Following the December 18 theatrical debut, Kalshi settled key major character contracts:
        </p>
        <ul>
          <li>
            <strong>Settled Yes:</strong> <strong>Benedict Cumberbatch</strong> as Doctor Strange, <strong>Benedict Wong</strong> as Wong, and <strong>Brie Larson</strong> as Captain Marvel all officially settled <strong>Yes</strong>.
          </li>
          <li>
            <strong>Longshots Faded:</strong> Rumored cameos that never materialized—including <strong>Tom Holland</strong> and <strong>Andrew Garfield</strong> as Spider-Man and <strong>Xochitl Gomez</strong> as America Chavez—cratered into the low single digits as theaters confirmed the final cut.
          </li>
        </ul>

        <h2>3. Box Office Totals: Record Opening, Steep Drop, and $1.59B Worldwide</h2>
        <p>
          Prediction markets also took a beating on the box office front. On Polymarket, traders had priced a <strong>$400 million+ domestic opening weekend</strong> at over 91%–93% before reviews dropped.
        </p>
        <p>
          When the dust settled, <em>Avengers: Doomsday</em> still rewrote the record books—just short of Wall Street and Polymarket&apos;s lofty $400M ceiling:
        </p>
        <ul>
          <li>
            <strong>Opening Weekend (Dec. 18–20):</strong> Earned <strong>$365.3 million domestically</strong> (including a $180 million opening Friday), edging out <em>Avengers: Endgame</em> ($357.1M) for the biggest domestic debut of all time, alongside a <strong>$977.55 million global opening</strong>.
          </li>
          <li>
            <strong>Christmas Second Weekend (Dec. 25–27):</strong> Added <strong>$118 million domestically</strong>—a steep <strong>68% drop</strong> from its opening weekend, yet still the fourth-biggest second weekend in history, pushing its 10-day domestic haul to $637.2 million.
          </li>
          <li>
            <strong>Latest Totals (Through Monday, Dec. 28):</strong> After pulling in a massive <strong>$21.2 million on its second Monday</strong>—outpacing <em>Endgame</em> ($10.7M) and <em>Spider-Man: Brand New Day</em> ($16.6M) on the same day—<em>Avengers: Doomsday</em> now stands at <strong>$658.4 million domestically</strong>, <strong>$933.4 million internationally</strong>, and <strong>$1.59 billion worldwide</strong>.
          </li>
        </ul>
        <p>
          Despite the worst critical reception in Marvel Studios history, <em>Doomsday</em> has already passed the original 2012 <em>The Avengers</em> ($1.52B) globally and helped propel Disney past $6 billion at the 2026 worldwide box office.
        </p>

        <div className="my-8 rounded-xl border border-purple-200 bg-purple-50/50 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-purple-900 mb-3">
            Avengers: Doomsday Markets &amp; Box Office Quick Intel Grid
          </h3>
          <pre className="font-mono text-xs sm:text-sm text-gray-800 overflow-x-auto whitespace-pre leading-relaxed">
{`Avengers: Doomsday Markets & Box Office Quick Intel Grid
├── Kalshi RT Market (kxrt-ave): Settled at 40% (Dec. 21, 10:00 AM ET) | $39.63M Volume
├── Kalshi Cast Market (kxroleinproductiondoomsday): ~$9.8M Vol | Cumberbatch, Wong, Larson = YES
├── Polymarket $400M+ Opening: Settled NO (Opened to record $365.3M domestic)
├── Second Weekend (Christmas): $118M domestic (-68% drop; 4th-biggest 2nd weekend ever)
├── Domestic Total (Thru Dec. 28): $658.4 Million (incl. $21.2M second Monday)
└── Worldwide Total (Thru Dec. 28): $1.59 Billion ($933.4M International)`}
          </pre>
        </div>

        <h2>Verifiable Sources &amp; Further Reading</h2>
        <ul>
          <li>
            Kalshi:{' '}
            <a href="https://kalshi.com/markets/kxrt/rotten-tomatoes-scores/kxrt-ave" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Avengers: Doomsday Rotten Tomatoes Score (kxrt-ave) Final Settlement
            </a>
          </li>
          <li>
            Kalshi:{' '}
            <a href="https://kalshi.com/markets/kxroleinproductiondoomsday/kxroleinproductiondoomsday/kxroleinproductiondoomsday" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Avengers: Doomsday Cast Odds &amp; Resolutions (kxroleinproductiondoomsday)
            </a>
          </li>
          <li>
            The Numbers:{' '}
            <a href="https://www.the-numbers.com/movie/Avengers-Doomsday-(2026)" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Avengers: Doomsday (2026) — Box Office and Financial Information
            </a>
          </li>
          <li>
            Action Network:{' '}
            <a href="https://www.actionnetwork.com/entertainment/avengers-doomsday-box-office-polymarket-predictions" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Avengers: Doomsday Box Office Results and Polymarket Odds
            </a>
          </li>
        </ul>
      </NewsArticle>
    </>
  );
}

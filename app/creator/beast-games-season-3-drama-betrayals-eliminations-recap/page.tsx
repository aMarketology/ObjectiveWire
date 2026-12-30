import type { Metadata } from 'next';
import Link from 'next/link';
import { NewsArticle } from '@/components/articles/NewsArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/creator/beast-games-season-3-drama-betrayals-eliminations-recap';
const ARTICLE_URL = `https://www.objectivewire.com${SLUG}`;
const OG_IMAGE = '/thumbnails/creator-beast-games-season-3-drama-betrayals-eliminations-recap.jpg';

export const metadata: Metadata = {
  title: 'Beast Games Season 3 Recap: Every Major Betrayal, Elimination, and Comeback Twist Through Episode 5',
  description:
    'From a $500,000 team betrayal to a 10-player Elimination City comeback, here is a full breakdown of the drama and eliminations in Beast Games Season 3—and what to expect in Episodes 6–10.',
  keywords: [
    'Beast Games Season 3 drama and eliminations',
    'Beast Games World Champions Episode 5',
    'Beast Games Elimination City twist',
    'MrBeast $5 million grand prize',
    'Rick Petersen Australia Beast Games',
    'Beast Games Season 3 Episodes 6-10',
    'Last Ship Standing Bribe Your Way to Rome',
  ],
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    title: 'Beast Games Season 3 Recap: Every Major Betrayal, Elimination, and Comeback Twist Through Episode 5',
    description:
      'From a $500,000 team betrayal to a 10-player Elimination City comeback, here is a full breakdown of the drama and eliminations in Beast Games Season 3—and what to expect in Episodes 6–10.',
    type: 'article',
    url: ARTICLE_URL,
    siteName: 'Objective Wire',
    authors: ['Jack Sterling'],
    publishedTime: '2026-12-29T19:45:00Z',
    modifiedTime: '2026-12-29T19:45:00Z',
    section: 'Creators',
    tags: ['Beast Games', 'MrBeast', 'Prime Video', 'Season 3', 'Elimination City', 'Recap'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Beast Games Season 3 drama, betrayals, Elimination City comeback, and Top 22 eliminations recap',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Down to 22 Players: Inside the Brutal Eliminations and Drama of Beast Games: World Champions',
    description:
      'From a $500,000 team betrayal to a 10-player Elimination City comeback, here is every major twist in Beast Games Season 3 through Episode 5.',
    images: [OG_IMAGE],
  },
};

export default function BeastGamesSeason3DramaEliminationsRecapPage() {
  return (
    <>
      <NewsArticleSchema
        title="Beast Games Season 3 Recap: Every Major Betrayal, Elimination, and Comeback Twist Through Episode 5"
        description="From a $500,000 team betrayal to a 10-player Elimination City comeback, here is a full breakdown of the drama and eliminations in Beast Games Season 3—and what to expect in Episodes 6–10."
        author="Jack Sterling"
        authorUrl="https://www.objectivewire.org/authors/jack-sterling"
        publishedTime="2026-12-29T19:45:00Z"
        modifiedTime="2026-12-29T19:45:00Z"
        articleUrl={ARTICLE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Creators"
        keywords={[
          'Beast Games Season 3 drama and eliminations',
          'Beast Games World Champions Episode 5',
          'Beast Games Elimination City twist',
          'MrBeast $5 million grand prize',
          'Rick Petersen Australia Beast Games',
        ]}
      />

      <NewsArticle
        title="Beast Games Season 3: Every Major Betrayal, Elimination, and Comeback Twist So Far"
        subtitle="From 196 national representatives down to 22 players inside Beast City, here is a complete breakdown of the $500,000 bribe, Elimination City’s 10-player comeback, and what awaits in Episodes 6–10."
        category="Creators"
        categoryColor="orange"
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
          { name: 'Creators', item: '/creator' },
          { name: 'Beast Games Season 3', item: '/creator/beast-games-season-3-release-date-prize-players' },
          { name: 'Drama & Eliminations Recap', item: SLUG },
        ]}
        keyTakeaways={[
          'Beast Games: World Champions launched with 196 contestants—one representing each country—competing for a $5,000,000 grand prize, with 174 eliminated and just 22 remaining after Episode 5.',
          'Season 3’s signature twist, Elimination City, sent defeated contestants underground for a second chance, culminating in 10 comeback players re-entering Beast City in Episode 5.',
          'Episode 2’s $500,000 team betrayal during the World Map Puzzle permanently fractured trust across alliances, while Rick Petersen (Australia) stands out after never being eliminated.',
          'Episodes 6–10 roll out in late December 2026 and early January 2027, featuring high-stakes installments including "Last Ship Standing" and "Bribe Your Way to Rome."',
        ]}
        keyTakeawaysColor="orange"
        faqItems={[
          {
            question: 'How does the Elimination City twist work in Beast Games Season 3?',
            answer:
              'Instead of sending defeated contestants straight home, Season 3 funneled eliminated players into an underground hub called Elimination City, where 10 competitors fought their way back into Beast City during Episode 5.',
          },
          {
            question: 'How many players are left in Beast Games: World Champions after Episode 5?',
            answer:
              'After 174 contestants were officially eliminated across the first five episodes and the Cube Challenge, 22 players remain standing in Beast City for the $5,000,000 grand prize.',
          },
          {
            question: 'When do Beast Games Season 3 Episodes 6–10 release?',
            answer:
              'Episodes 6 through 10 roll out across late December 2026 and early January 2027 on Prime Video, including upcoming installments "Last Ship Standing" and "Bribe Your Way to Rome."',
          },
        ]}
        tags={['Beast Games', 'MrBeast', 'Prime Video', 'Season 3', 'Elimination City', 'Recap']}
        slug="beast-games-season-3-drama-betrayals-eliminations-recap"
        url={ARTICLE_URL}
        thumbnail={{
          src: OG_IMAGE,
          alt: 'Beast Games Season 3 drama, betrayals, Elimination City comeback, and Top 22 eliminations recap',
        }}
        sidebarMedia={[
          {
            type: 'youtube',
            title: 'Beast Games Season 3 Highlights & Drama Recap',
            url: 'https://www.youtube.com/watch?v=ckdBWh9iNCU',
            source: 'YouTube Recap',
          },
          {
            type: 'link',
            title: 'Objective Wire: Beast Games Season 3 Top 22 Standings & Cash Leaders',
            url: 'https://www.objectivewire.com/creator/beast-games-season-3-episodes-1-5-recap-top-22-standings',
            source: 'Objective Wire',
          },
          {
            type: 'link',
            title: 'Objective Wire: Beast Games Season 3 Release Schedule & Prize Guide',
            url: 'https://www.objectivewire.com/creator/beast-games-season-3-release-date-prize-players',
            source: 'Objective Wire',
          },
          {
            type: 'link',
            title: 'Prime Video Official Series Page: Beast Games Season 3',
            url: 'https://www.primevideo.com/detail/0P3CYGEBRJPVPXCBTT883N9SV8',
            source: 'Prime Video',
          },
        ]}
      >
        <p className="lead font-medium text-lg text-gray-800">
          <strong><em>Beast Games: World Champions</em></strong> has wasted no time raising the stakes. Hosted by Jimmy &ldquo;MrBeast&rdquo; Donaldson, <Link href="/creator/beast-games-season-3-release-date-prize-players" className="text-amber-700 font-semibold hover:underline">Season 3</Link> launched with <strong>196 contestants—one representing each country</strong>—battling for a <strong>$5 million grand prize</strong>. Five episodes in, the competition has been nothing short of ruthless, leaving just <strong>22 players</strong> standing in Beast City.
        </p>

        <p>
          Between six-figure bribes, fractured alliances, and a massive underground redemption twist, here is a complete breakdown of the drama and eliminations through Episode 5—and what is coming next.
        </p>

        <h2>The Format: Beast City vs. Elimination City</h2>
        <p>
          While the core premise remains classic MrBeast spectacle, Season 3 introduced a major structural twist: <strong>Elimination City</strong>. Rather than sending defeated contestants straight home, eliminated players are funneled into an underground hub where <strong>10 competitors</strong> have the chance to fight their way back into the main game. That looming comeback has kept tension boiling on both sides of the arena.
        </p>

        <h2>Episode-by-Episode Breakdown (Episodes 1–5)</h2>
        <ul>
          <li>
            <strong>Episode 1 – &ldquo;The World Competes for $5,000,000&rdquo;:</strong> The premiere kicked off with <strong>Air Hockey duels</strong> and rapid-fire alliance building. The first major betrayal set the cutthroat tone early, leaving 96 players in Beast City, 100 sent to Elimination City, and 20 out.
          </li>
          <li>
            <strong>Episode 2 – &ldquo;$500,000 to Betray Your Team&rdquo;:</strong> Greed took center stage during the <strong>World Map Puzzle</strong>, a challenge featuring blindfolded building and deliberate sabotage. A massive <strong>$500,000 bribe</strong> forced contestants to choose between team loyalty and self-preservation, triggering a bloodbath that cut Beast City in half to 48 players (with 148 in Elimination City and 80 eliminated).
          </li>
          <li>
            <strong>Episode 3 – &ldquo;The Price of Power&rdquo;:</strong> Strategy overshadowed raw skill in a tense round of <strong>Rock, Paper, Scissors</strong>, where team captains had to decide how much they were willing to sacrifice to keep their squads alive. By the end of the episode, 24 remained in Beast City, 95 sat in Elimination City, and 71 were permanently out.
          </li>
          <li>
            <strong>Episode 4 – &ldquo;The Golden Games&rdquo;:</strong> The first-ever &ldquo;Golden Games&rdquo; brought out the <strong>Pyramid of Fire</strong> alongside high-stakes challenges and massive cash prizes. The field narrowed further to 24 in Beast City, 30 clinging to life in Elimination City, and 142 eliminated.
          </li>
          <li>
            <strong>Episode 5 – &ldquo;Worlds Collide&rdquo;:</strong> Everything came to a head in the <strong>Cube Challenge</strong> and the long-awaited redemption showdown. Ten players from Elimination City successfully fought their way back into the main competition, shaking up every existing alliance. When the dust settled, <strong>174 players were officially eliminated</strong>, leaving just <strong>22 contestants</strong> remaining in Beast City.
          </li>
        </ul>

        <h2>Biggest Storylines Heading Into the Second Half</h2>
        <ul>
          <li>
            <strong>The $500,000 Shadow:</strong> Episode 2&apos;s massive cash bribe didn&apos;t just eliminate players—it permanently fractured trust across the remaining cast, making every alliance fragile.
          </li>
          <li>
            <strong>The 10-Player Comeback:</strong> Reintroducing 10 battle-tested survivors from Elimination City has completely upended the social dynamics inside Beast City.
          </li>
          <li>
            <strong>Standout Survivors:</strong> Amid a brutal elimination rate that has wiped out over 88% of the original cast, <strong>Rick Petersen (Australia)</strong> has emerged as a player to watch—remaining in Beast City without ever having been eliminated.
          </li>
        </ul>

        <h2>What&apos;s Next: Episodes 6–10</h2>
        <p>
          The race for the $5 million prize is set to intensify across <strong>Episodes 6 through 10</strong>, scheduled to roll out in <strong>late December 2026 and early January 2027</strong>. Upcoming installments—including <strong><em>Last Ship Standing</em></strong> and <strong><em>Bribe Your Way to Rome</em></strong>—promise even bigger strategic traps, higher-stakes challenges, and a final showdown among the <Link href="/creator/beast-games-season-3-episodes-1-5-recap-top-22-standings" className="text-amber-700 font-semibold hover:underline">last 22 competitors standing</Link>.
        </p>

        <div className="my-8 rounded-xl border border-amber-200 bg-amber-50/50 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-amber-900 mb-3">
            Beast Games Season 3 Quick Intel Grid
          </h3>
          <pre className="font-mono text-xs sm:text-sm text-gray-800 overflow-x-auto whitespace-pre leading-relaxed">
{`Beast Games Season 3 Quick Intel Grid
├── Title: Beast Games: World Champions (Season 3)
├── Host: Jimmy "MrBeast" Donaldson
├── Starting Field & Prize: 196 Players (1 per country) | $5,000,000 Grand Prize
├── Remaining After Ep. 5: 22 Players in Beast City (174 Eliminated)
├── Major Twist: Elimination City (10 eliminated players won their way back in Ep. 5)
└── Upcoming Episodes: Episodes 6–10 (Late Dec. 2026 – Early Jan. 2027), incl. Last Ship Standing`}
          </pre>
        </div>

        <p>
          The video below highlights the high-stakes challenges and drama from <em>Beast Games</em> Season 3.
        </p>

        <div className="my-6 aspect-video w-full overflow-hidden rounded-xl border border-gray-200 bg-black shadow-sm">
          <iframe
            className="h-full w-full"
            src="https://www.youtube.com/embed/ckdBWh9iNCU"
            title="Beast Games Season 3 Challenges & Drama Highlights"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <h2>Related Beast Games Season 3 Coverage</h2>
        <ul>
          <li>
            <Link href="/creator/beast-games-season-3-episodes-1-5-recap-top-22-standings" className="text-blue-600 hover:underline">
              Beast Games Season 3 (Ep. 1–5) Recap &amp; Top 22 Standings: Cash Leaders &amp; Dec. 30 Preview
            </Link>
          </li>
          <li>
            <Link href="/creator/beast-games-season-3-release-date-prize-players" className="text-blue-600 hover:underline">
              196 Players, $5 Million, and the Roman Colosseum: Beast Games Season 3 Full Guide
            </Link>
          </li>
          <li>
            <Link href="/creator/beast-games-season-3-rumors-prediction-markets" className="text-blue-600 hover:underline">
              Beast Games Season 3 Rumors &amp; Prediction Market Odds
            </Link>
          </li>
        </ul>
      </NewsArticle>
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { NewsArticle } from '@/components/articles/NewsArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/reality-tv/amazing-race/season-39/finale-winners-javi-erin';
const ARTICLE_URL = `https://www.objectivewire.com${SLUG}`;
const OG_IMAGE = '/thumbnails/reality-tv-amazing-race-season-39-finale-winners-javi-erin.jpg';

export const metadata: Metadata = {
  title: 'Wire-to-Wire Redemption: Javi Vintimilla & Erin Taylor Win The Amazing Race Season 39’s $1M Prize',
  description:
    'Fort Lauderdale married couple Javi Vintimilla and Erin Taylor came from behind in Oahu to win Season 39 of The Amazing Race and its $1 million grand prize on December 9, 2026.',
  keywords: [
    'The Amazing Race Season 39 winners Javi Erin',
    'Javi Vintimilla Erin Taylor Amazing Race 39',
    'The Amazing Race 2026 finale recap',
    'Ali Krieger Joanna Lohman Amazing Race second place',
    'Turtle Bay Oahu final pit stop',
    'Amazing Race Season 39 $1 million winners',
  ],
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    title: 'Wire-to-Wire Redemption: Javi Vintimilla & Erin Taylor Win The Amazing Race Season 39’s $1M Prize',
    description:
      'Fort Lauderdale married couple Javi Vintimilla and Erin Taylor came from behind in Oahu to win Season 39 of The Amazing Race and its $1 million grand prize on December 9, 2026.',
    type: 'article',
    url: ARTICLE_URL,
    siteName: 'Objective Wire',
    authors: ['Jack Sterling'],
    publishedTime: '2026-12-10T18:00:00Z',
    modifiedTime: '2026-12-10T18:00:00Z',
    section: 'Entertainment',
    tags: ['The Amazing Race', 'Season 39', 'Reality TV', 'CBS', 'Javi Vintimilla', 'Erin Taylor', 'Ali Krieger'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Javi Vintimilla and Erin Taylor win The Amazing Race Season 39 $1 million grand prize in Oahu',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Amazing Race Season 39 Finale Recap: How Javi & Erin Outlasted the Field in Hawaii',
    description:
      'Javi Vintimilla and Erin Taylor rallied in Oahu to defeat Ali Krieger & Joanna Lohman and win The Amazing Race Season 39.',
    images: [OG_IMAGE],
  },
};

export default function AmazingRace39FinaleWinnersPage() {
  return (
    <>
      <NewsArticleSchema
        title="Wire-to-Wire Redemption: Javi Vintimilla & Erin Taylor Win The Amazing Race Season 39’s $1M Prize"
        description="Fort Lauderdale married couple Javi Vintimilla and Erin Taylor came from behind in Oahu to win Season 39 of The Amazing Race and its $1 million grand prize on December 9, 2026."
        author="Jack Sterling"
        authorUrl="https://www.objectivewire.org/authors/jack-sterling"
        publishedTime="2026-12-10T18:00:00Z"
        modifiedTime="2026-12-10T18:00:00Z"
        articleUrl={ARTICLE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Entertainment"
        keywords={[
          'The Amazing Race Season 39 winners Javi Erin',
          'Javi Vintimilla Erin Taylor Amazing Race 39',
          'The Amazing Race 2026 finale recap',
          'Turtle Bay Oahu final pit stop',
        ]}
      />

      <NewsArticle
        title="Wire-to-Wire Redemption: Javi Vintimilla and Erin Taylor Win The Amazing Race Season 39’s $1 Million Prize"
        subtitle="After traveling more than 25,000 miles across five continents, nine countries, and 13 cities, Fort Lauderdale married couple Javi Vintimilla and Erin Taylor rallied from last place in Oahu to edge out Ali Krieger and Joanna Lohman at Turtle Bay."
        category="Entertainment"
        categoryColor="purple"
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
          { name: 'Reality TV', item: '/reality-tv' },
          { name: 'Amazing Race Season 39', item: '/reality-tv/amazing-race/season-39' },
          { name: 'Finale Winners Recap', item: SLUG },
        ]}
        keyTakeaways={[
          'Fort Lauderdale married couple Javi Vintimilla and Erin Taylor won The Amazing Race Season 39 and its $1 million grand prize on Wednesday, December 9, 2026 on CBS.',
          'Former USWNT soccer teammates Ali Krieger and Joanna Lohman finished minutes behind in 2nd place, with Conner Wilson and Garrett McGuire finishing 3rd.',
          'The Oahu finale featured taro harvesting and poi pounding in Kaneohe, a Spam musubi task at Kolohe Cafe, a first-ever Road Block relay at Kawela Bay, and a final beach puzzle dig at Turtle Bay.',
          'Vintimilla and Taylor opened Season 39 with a Leg 1 victory before closing out the 25,000+ mile route on top, and welcomed a baby boy in late 2026 after keeping their win secret for over a year.',
        ]}
        keyTakeawaysColor="purple"
        faqItems={[
          {
            question: 'Who won The Amazing Race Season 39?',
            answer:
              'Fort Lauderdale married couple Javi Vintimilla and Erin Taylor won The Amazing Race Season 39 and the $1 million grand prize in the December 9, 2026 finale on Oahu, Hawaii.',
          },
          {
            question: 'Who finished in second and third place on The Amazing Race Season 39?',
            answer:
              'Former USWNT soccer stars Ali Krieger and Joanna Lohman finished minutes behind in second place, while Conner Wilson and Garrett McGuire placed third after missing the final puzzle clue.',
          },
        ]}
        tags={['The Amazing Race', 'Season 39', 'Reality TV', 'CBS', 'Javi Vintimilla', 'Erin Taylor', 'Ali Krieger']}
        slug="finale-winners-javi-erin"
        url={ARTICLE_URL}
        thumbnail={{
          src: OG_IMAGE,
          alt: 'Javi Vintimilla and Erin Taylor win The Amazing Race Season 39 $1 million grand prize in Oahu',
        }}
        sidebarMedia={[
          {
            type: 'youtube',
            title: 'The Final Leg: Who Will Win? | The Amazing Race 39 | CBS',
            url: 'https://youtu.be/m3Ji3C2j20U?si=7sCVsDaJFIa5BFg2',
            source: 'The Amazing Race · CBS',
          },
          {
            type: 'youtube',
            title: 'Their Final Paddle to the Mat! | Eighth Elimination | The Amazing Race 39 | CBS',
            url: 'https://youtube.com/shorts/n3fAHMrVRZ0?si=nEbA6oxC8sVEKFkU',
            source: 'The Amazing Race · CBS',
          },
          {
            type: 'youtube',
            title: 'Can their relationship survive The Amazing Race? | S39 on CBS',
            url: 'https://youtube.com/shorts/VYHCOdJslWo?si=ORk14CpVO967t9hM',
            source: 'The Amazing Race · CBS',
          },
        ]}
      >
        <p className="lead font-medium text-lg text-gray-800">
          <strong>HONOLULU</strong> — After traveling more than <strong>25,000 miles</strong> across five continents, nine countries, and 13 cities, Fort Lauderdale married couple <strong>Javi Vintimilla</strong> and <strong>Erin Taylor</strong> officially crossed the finish mat first in Oahu to win <strong>The Amazing Race Season 39</strong> and its <strong>$1 million grand prize</strong>.
        </p>

        <p>
          Airing Wednesday night, December 9, 2026 on CBS, the finale brought the <Link href="/reality-tv/amazing-race/season-39" className="text-purple-700 font-semibold hover:underline">Season 39 field&apos;s final three teams</Link> from New Zealand to Hawaii for a high-pressure coastal showdown—where Vintimilla and Taylor rallied from last place during the final challenge to edge out former USWNT soccer stars <strong>Ali Krieger</strong> and <strong>Joanna Lohman</strong> by minutes at Turtle Bay.
        </p>

        <h2>Season 39 Finale &amp; Champions Ledger</h2>
        <p>
          Originally entered as a birthday gift request from Taylor to Vintimilla, the South Florida travel-industry couple opened Season 39 with a Leg 1 victory before closing out the season on top—and later welcomed a baby boy in late 2026 after keeping their win secret for over a year.
        </p>

        <div className="my-8 rounded-xl border border-purple-200 bg-purple-50/50 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-purple-800 mb-3">
            The Amazing Race Season 39 Finale Fact Sheet
          </h3>
          <pre className="font-mono text-xs sm:text-sm text-gray-800 overflow-x-auto whitespace-pre leading-relaxed">
{`THE AMAZING RACE SEASON 39 FINALE FACT SHEET
├── Season Champions ($1,000,000) │ Javi Vintimilla & Erin Taylor (Married couple, Fort Lauderdale, FL)
├── 2nd Place (Runners-Up)        │ Ali Krieger & Joanna Lohman (Former soccer teammates)
├── 3rd Place                     │ Conner Wilson & Garrett McGuire
├── Finale Air Date               │ Wednesday, December 9, 2026 (CBS / Paramount+)
├── Final Destination & Pit Stop  │ Oahu’s North Shore & Turtle Bay, Hawaii
└── Total Route                   │ 25,000+ miles across 5 continents, 9 countries, and 13 cities`}
          </pre>
        </div>

        <h2>Finale Breakdown: How Javi &amp; Erin Pulled Off the Comeback in Oahu</h2>
        <p>
          Landing in Hawaii from New Zealand, all three teams faced a tight, mistake-punishing final leg with zero margin for error:
        </p>
        <p className="font-mono text-xs sm:text-sm bg-gray-100 rounded-lg px-4 py-3 text-gray-800">
          <strong>Oahu Final Leg Progression:</strong> [Helipad Arrival &amp; Kalo Farm Taro/Poi] ➔ [Road Cat-and-Mouse &amp; Kolohe Cafe] ➔ [Kawela Bay Surf &amp; Board Relay] ➔ [Turtle Bay Final Dig &amp; Footrace]
        </p>

        <ul>
          <li>
            <strong>Taro Harvesting &amp; Poi Pounding:</strong> At Kalo Farm in Kaneohe, both Javi &amp; Erin and Ali &amp; Joanna cleanly harvested all 20 taro plants on their first attempt, while Conner &amp; Garrett needed four tries before making up ground while the other teams struggled with pounding poi.
          </li>
          <li>
            <strong>Highway Cat-and-Mouse &amp; Spam Musubi:</strong> Trailing on navigation, Vintimilla and Taylor tailed Conner &amp; Garrett&apos;s vehicle toward the next clue before the guys pulled a sharp U-turn to shake them. Despite the detour, Javi and Erin recovered quickly, cleared the Spam musubi eating task at Kolohe Cafe, and pulled out of the lot ahead of the pack.
          </li>
          <li>
            <strong>First-Ever Road Block Relay at Kawela Bay:</strong> In a franchise first, one teammate built surfboards while the other hit the waves to ride a 10-second break. Javi finished his board task first, but Erin—entering the water with zero surfing experience—pushed through early frustration to catch her wave after Conner and Ali cleared theirs.
          </li>
          <li>
            <strong>The Final Puzzle &amp; Beach Dig at Turtle Bay:</strong> Although Conner &amp; Garrett solved the final puzzle first, confusion over the closing riddle opened the door. Vintimilla and Taylor cracked the clue, located the buried sea turtle marker in the sand just ahead of Ali &amp; Joanna, and sprinted to host Phil Keoghan at the Turtle Bay Pit Stop to clinch the $1 million title.
          </li>
        </ul>

        <h2>The Amazing Race Season 39 Final Standings</h2>

        <div className="my-8 not-prose overflow-x-auto rounded-xl border border-purple-200 shadow-sm">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-purple-700 text-white">
                <th className="px-4 py-3 text-left font-bold">Final Place</th>
                <th className="px-4 py-3 text-left font-bold">Team</th>
                <th className="px-4 py-3 text-left font-bold">Relationship / Background</th>
                <th className="px-4 py-3 text-left font-bold">Final Leg Outcome</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-100 bg-white">
              <tr>
                <td className="px-4 py-3 font-bold text-purple-900">1st</td>
                <td className="px-4 py-3 font-semibold text-gray-900">Javi Vintimilla &amp; Erin Taylor</td>
                <td className="px-4 py-3 text-gray-700">Married Couple (Fort Lauderdale, FL)</td>
                <td className="px-4 py-3 font-semibold text-emerald-700">Won $1,000,000 Grand Prize</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-bold text-gray-700">2nd</td>
                <td className="px-4 py-3 font-semibold text-gray-900">Ali Krieger &amp; Joanna Lohman</td>
                <td className="px-4 py-3 text-gray-700">Former Soccer Teammates</td>
                <td className="px-4 py-3 text-gray-700">Finished minutes behind in 2nd</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-bold text-gray-700">3rd</td>
                <td className="px-4 py-3 font-semibold text-gray-900">Conner Wilson &amp; Garrett McGuire</td>
                <td className="px-4 py-3 text-gray-700">Friends / Competitors</td>
                <td className="px-4 py-3 text-gray-700">Missed final puzzle clue; finished 3rd</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Verifiable Sources &amp; Further Reading</h2>
        <ul>
          <li>
            Paramount+ Official Finale Recap:{' '}
            <a href="https://www.paramountplus.com/sneak-peak/the-amazing-race-season-39-winner/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              The Amazing Race Season 39: Who Won? (Spoilers)
            </a>
          </li>
          <li>
            TV Insider Finale Breakdown:{' '}
            <a href="https://www.tvinsider.com/1308083/who-won-the-amazing-race-2026-erin-javi-season-39-finale-recap/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Who Won The Amazing Race 2026? Erin and Javi Are Season 39 Winners
            </a>
          </li>
          <li>
            CBS Miami Couple Feature:{' '}
            <a href="https://www.cbsnews.com/miami/news/amazing-race-season-39-fort-lauderdale-couple-erin-taylor-javi-vintimilla/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Fort Lauderdale Couple Kept The Amazing Race Secret for Nearly a Year Before Season Premiere
            </a>
          </li>
          <li>
            TVLine Episode Recap:{' '}
            <a href="https://www.tvline.com/2341376/the-amazing-race-season-39-finale-recap-erin-javi-win/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              The Amazing Race Season 39 Finale Recap: Erin And Javi Win
            </a>
          </li>
        </ul>
      </NewsArticle>
    </>
  );
}

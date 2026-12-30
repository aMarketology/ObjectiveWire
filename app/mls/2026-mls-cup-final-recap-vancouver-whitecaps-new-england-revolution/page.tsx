import type { Metadata } from 'next';
import Link from 'next/link';
import { NewsArticle } from '@/components/articles/NewsArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/mls/2026-mls-cup-final-recap-vancouver-whitecaps-new-england-revolution';
const ARTICLE_URL = `https://www.objectivewire.com${SLUG}`;
const OG_IMAGE = '/thumbnails/mls-2026-mls-cup-final-recap-vancouver-whitecaps-new-england-revolution.jpg';

export const metadata: Metadata = {
  title: '2026 MLS Cup Final Recap & Postseason Wrap: Vancouver Whitecaps Capture First-Ever Title in 1-0 Win Over New England',
  description:
    'Vancouver Whitecaps FC defeated the New England Revolution 1-0 on December 18, 2026, to win their first MLS Cup title. Read the full final recap, Mathías Laborda’s MVP heroics, and a complete 2026 postseason wrap.',
  keywords: [
    '2026 MLS Cup Final recap Vancouver Whitecaps New England Revolution',
    'Mathías Laborda MLS Cup MVP',
    'Vancouver Whitecaps first MLS Cup',
    'New England Revolution 0-6 MLS Cup Finals',
    'Thomas Müller Vancouver Whitecaps',
    '2026 MLS Cup Playoffs bracket wrap',
    'MLS 2027 Sprint Season',
  ],
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    title: '2026 MLS Cup Final Recap & Postseason Wrap: Vancouver Whitecaps Capture First-Ever Title in 1-0 Win Over New England',
    description:
      'Vancouver Whitecaps FC defeated the New England Revolution 1-0 on December 18, 2026, to win their first MLS Cup title. Read the full final recap, Mathías Laborda’s MVP heroics, and a complete 2026 postseason wrap.',
    type: 'article',
    url: ARTICLE_URL,
    siteName: 'Objective Wire',
    authors: ['Jack Brennan'],
    publishedTime: '2026-12-30T13:00:00Z',
    modifiedTime: '2026-12-30T13:00:00Z',
    section: 'Sports',
    tags: ['MLS', 'MLS Cup Final', 'Vancouver Whitecaps', 'New England Revolution', 'Mathías Laborda', 'Thomas Müller'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Vancouver Whitecaps FC 1-0 New England Revolution 2026 MLS Cup Final recap at BC Place',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Redemption at BC Place: How Mathías Laborda and the Whitecaps Ended a Wild 2026 MLS Postseason',
    description:
      'Mathías Laborda scored the 63rd-minute winner in front of 54,620 at BC Place as Vancouver Whitecaps FC won their first MLS Cup title, 1-0 over New England.',
    images: [OG_IMAGE],
  },
};

export default function MlsCupFinal2026RecapPage() {
  return (
    <>
      <NewsArticleSchema
        title="2026 MLS Cup Final Recap & Postseason Wrap: Vancouver Whitecaps Capture First-Ever Title in 1-0 Win Over New England"
        description="Vancouver Whitecaps FC defeated the New England Revolution 1-0 on December 18, 2026, to win their first MLS Cup title. Read the full final recap, Mathías Laborda’s MVP heroics, and a complete 2026 postseason wrap."
        author="Jack Brennan"
        authorUrl="https://www.objectivewire.org/authors/jack-brennan"
        publishedTime="2026-12-30T13:00:00Z"
        modifiedTime="2026-12-30T13:00:00Z"
        articleUrl={ARTICLE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Sports"
        keywords={[
          '2026 MLS Cup Final recap Vancouver Whitecaps New England Revolution',
          'Mathías Laborda MLS Cup MVP',
          'Vancouver Whitecaps first MLS Cup',
          'New England Revolution 0-6 MLS Cup Finals',
          'MLS 2027 Sprint Season',
        ]}
      />

      <NewsArticle
        title="2026 MLS Cup Final Recap & Postseason Wrap: Vancouver Whitecaps Claim First-Ever Title at BC Place"
        subtitle="In front of a club MLS-era record crowd of 54,620 on December 18, 2026, substitute Mathías Laborda fired home the 63rd-minute winner to lift Vancouver Whitecaps FC past the New England Revolution, 1–0, and close out MLS’s fall championship era."
        category="MLS"
        categoryColor="blue"
        topicTag="sports"
        publishDate="December 30, 2026"
        readTime="5 min read"
        author={{
          name: 'Jack Brennan',
          role: 'Sports & Investigations Reporter, Objective Wire',
          authorSlug: 'jack-brennan',
        }}
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'MLS', item: '/mls' },
          { name: '2026 MLS Playoffs', item: '/mls/2026-mls-cup-playoffs-recap-upsets-bracket' },
          { name: '2026 MLS Cup Final Recap', item: SLUG },
        ]}
        keyTakeaways={[
          'Vancouver Whitecaps FC defeated the New England Revolution 1–0 on Dec. 18, 2026 before 54,620 fans at BC Place to capture their first MLS Cup title and become the second Canadian club to win it.',
          'Substitute Mathías Laborda scored the 63rd-minute match-winner off a low cross from half-time sub Emmanuel Sabbi to earn MLS Cup MVP honors, finally solving Revolution keeper Matt Turner (9 saves).',
          'New England fell to 0–6 all-time in MLS Cup Finals, while Vancouver outscored opponents 10–2 across five playoff matches with four shutouts.',
          'Vancouver earned a bye to the 2027 CONCACAF Champions Cup Round of 16 as MLS pivots to its 2027 Sprint Season on Feb. 20 ahead of a permanent move to a May MLS Cup.',
        ]}
        keyTakeawaysColor="blue"
        faqItems={[
          {
            question: 'Who won the 2026 MLS Cup Final?',
            answer:
              'Vancouver Whitecaps FC defeated the New England Revolution 1–0 on Friday, December 18, 2026 at BC Place in Vancouver to win their first MLS Cup championship.',
          },
          {
            question: 'Who won 2026 MLS Cup MVP?',
            answer:
              'Uruguayan defender Mathías Laborda won MLS Cup MVP after entering in the 41st minute for the injured Édier Ocampo and scoring the 63rd-minute match-winning goal.',
          },
          {
            question: 'When does the 2027 MLS Sprint Season start?',
            answer:
              'Major League Soccer kicks off its 2027 Sprint Season on February 20, 2027, transitioning the league calendar so MLS Cup moves permanently to May.',
          },
        ]}
        tags={['MLS', 'MLS Cup Final', 'Vancouver Whitecaps', 'New England Revolution', 'Mathías Laborda', 'Thomas Müller']}
        slug="2026-mls-cup-final-recap-vancouver-whitecaps-new-england-revolution"
        url={ARTICLE_URL}
        thumbnail={{
          src: OG_IMAGE,
          alt: 'Vancouver Whitecaps FC 1-0 New England Revolution 2026 MLS Cup Final recap at BC Place',
        }}
        sidebarMedia={[
          {
            type: 'youtube',
            title: 'MLS CUP FINAL: Vancouver Whitecaps vs. New England Revolution | ESPN FC',
            url: 'https://www.youtube.com/watch?v=acWAeFHTbUc',
            source: 'ESPN FC',
          },
          {
            type: 'link',
            title: 'MLSsoccer.com: CHAMPIONS: Vancouver Whitecaps bring home MLS Cup 2026 title',
            url: 'https://www.mlssoccer.com/news/champions-vancouver-whitecaps-bring-home-mls-cup-2026-title',
            source: 'MLSsoccer.com',
          },
          {
            type: 'link',
            title: 'New England Revolution: Recap | Revolution fall short in MLS Cup 2026',
            url: 'https://www.revolutionsoccer.net/news/recap-revolution-fall-short-in-mls-cup-2026-with-defeat-to-vancouver-whitecaps-fc',
            source: 'New England Revolution',
          },
          {
            type: 'link',
            title: 'Objective Wire: 2026 MLS Cup Playoffs Upsets & Bracket Recap',
            url: 'https://www.objectivewire.com/mls/2026-mls-cup-playoffs-recap-upsets-bracket',
            source: 'Objective Wire',
          },
        ]}
      >
        <p className="lead font-medium text-lg text-gray-800">
          The 2026 Major League Soccer season—and the league&apos;s long-standing fall championship era—closed out with a historic night in Canada.
        </p>

        <p>
          On <strong>Friday, December 18, 2026</strong>, <strong>Vancouver Whitecaps FC</strong> defeated the <strong>New England Revolution 1–0</strong> in front of an MLS-era club record crowd of <strong>54,620 at BC Place</strong> to capture their first-ever MLS Cup title. One year after falling 3–1 to Lionel Messi and Inter Miami CF in the 2025 final, head coach Jesper Sørensen&apos;s squad completed a dominant postseason redemption run, becoming just the second Canadian club to lift the trophy after Toronto FC in 2017.
        </p>

        <h2>Final Recap: Substitutes Break Through Against Matt Turner&apos;s Heroics</h2>
        <p>
          From the opening whistle, Vancouver dictated the tempo—outshooting New England 14–1 in a lopsided first half. The only reason the match remained scoreless at halftime was Revolution goalkeeper <strong>Matt Turner</strong>, who turned in a performance for the ages with <strong>nine saves</strong>—the most by a New England goalkeeper in an MLS Cup Final. Turner denied World Cup winner <strong>Thomas Müller</strong> from close range and kept out efforts from Bruno Caicedo and Tristan Blackmon to keep the visitors alive.
        </p>
        <p>
          Ultimately, Sørensen&apos;s bench decided the championship:
        </p>
        <ul>
          <li>
            <strong>The Match-Winner (63&apos;):</strong> Forced onto the pitch in the 41st minute for the injured Édier Ocampo, Uruguayan defender <strong>Mathías Laborda</strong> swept home a low cross from half-time substitute <strong>Emmanuel Sabbi</strong> to break the deadlock and send BC Place into a frenzy. Laborda&apos;s composed defending and decisive finish earned him <strong>MLS Cup MVP</strong> honors.
          </li>
          <li>
            <strong>Shutout Sealed:</strong> Vancouver goalkeeper <strong>Yohei Takaoka</strong> was not called into action until the 74th minute, when he denied Peyton Miller, before stopping a late effort from substitute Daniel Gazdag to preserve Vancouver&apos;s fourth shutout in five playoff matches.
          </li>
        </ul>
        <p>
          For the New England Revolution, the defeat extended one of North American sports&apos; most painful droughts. Returning to the final for the first time since 2014 under first-year head coach Marko Mitrović, New England fell to <strong>0–6 all-time in MLS Cup Finals</strong>.
        </p>

        <h2>2026 MLS Cup Playoffs Bracket Wrap</h2>
        <p>
          The road to BC Place was defined by massive <Link href="/mls/2026-mls-cup-playoffs-recap-upsets-bracket" className="text-blue-700 font-semibold hover:underline">Round One upsets in the East</Link> and relentless consistency from Vancouver in the West. Both Supporters&apos; Shield winners Nashville SC (77 regular-season points) and defending champions Inter Miami CF were swept 2–0 in the opening round by No. 9 FC Cincinnati and No. 7 Columbus Crew, respectively.
        </p>

        <div className="my-8 not-prose overflow-x-auto rounded-xl border border-blue-200 shadow-sm">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-blue-700 text-white">
                <th className="px-4 py-3 text-left font-bold">Postseason Round</th>
                <th className="px-4 py-3 text-left font-bold">Vancouver Whitecaps FC (West #1)</th>
                <th className="px-4 py-3 text-left font-bold">New England Revolution (East #3)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-100 bg-white">
              <tr>
                <td className="px-4 py-3 font-semibold text-gray-900">Round One (Best-of-3)</td>
                <td className="px-4 py-3 text-gray-800">Def. Real Salt Lake (2–0 series: 2–0, 1–0)</td>
                <td className="px-4 py-3 text-gray-800">Def. Philadelphia Union (2–1 series: 2–0, 0–1, 2–1)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-gray-900">Conference Semifinals</td>
                <td className="px-4 py-3 text-gray-800">Def. San Jose Earthquakes, 4–2</td>
                <td className="px-4 py-3 text-gray-800">Def. Columbus Crew, 2–1</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-gray-900">Conference Finals</td>
                <td className="px-4 py-3 text-gray-800">Def. St. Louis City SC, 2–0 (Brian White brace)</td>
                <td className="px-4 py-3 text-gray-800">Def. Charlotte FC, 2–0 (2 goals created by Jack Harrison)</td>
              </tr>
              <tr className="bg-blue-50/50">
                <td className="px-4 py-3 font-semibold text-gray-900">MLS Cup Final</td>
                <td className="px-4 py-3 font-semibold text-blue-800">Def. New England Revolution, 1–0</td>
                <td className="px-4 py-3 text-gray-700">Runners-up (0–6 all-time in MLS Cup Finals)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Across their five postseason matches, Vancouver outscored opponents <strong>10–2</strong>. <strong>Brian White</strong> (Vancouver), <strong>Preston Judd</strong> (San Jose Earthquakes), and <strong>Gonzalo Tapia</strong> (Columbus Crew) finished tied as the 2026 playoffs&apos; top goal scorers with three goals each.
        </p>

        <h2>What&apos;s Next: A New Era for MLS</h2>
        <p>
          Following a victory parade through Downtown Vancouver on December 19, the Whitecaps have little time to rest. As MLS Cup champions, they earned a direct bye to the Round of 16 of the <strong>2027 CONCACAF Champions Cup</strong>.
        </p>
        <p>
          Meanwhile, the 2026 Final marks the end of an era for the league itself: MLS is shifting its calendar starting next year, kicking off the <strong>2027 Sprint Season on February 20</strong> before moving MLS Cup permanently to May.
        </p>

        <div className="my-8 rounded-xl border border-blue-200 bg-blue-50/50 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-blue-900 mb-3">
            2026 MLS Cup Final &amp; Postseason Quick Intel Grid
          </h3>
          <pre className="font-mono text-xs sm:text-sm text-gray-800 overflow-x-auto whitespace-pre leading-relaxed">
{`2026 MLS Cup Final & Postseason Quick Intel Grid
├── Champions: Vancouver Whitecaps FC (1st MLS Cup title; 2nd Canadian club to win)
├── Final Score: Vancouver Whitecaps FC 1 – 0 New England Revolution (Dec. 18, 2026)
├── Venue & Attendance: BC Place, Vancouver — 54,620 (Whitecaps MLS-era record)
├── Match-Winner & MVP: Mathías Laborda (63', assisted by Emmanuel Sabbi)
├── Biggest Playoff Upsets: #1 Nashville SC & defending champ Inter Miami both swept in Round 1
└── What's Next: 2027 MLS Sprint Season starts Feb. 20; MLS Cup moves to May`}
          </pre>
        </div>

        <p>
          The video below captures the decisive goal, Matt Turner&apos;s standout saves, and Vancouver&apos;s trophy lift at BC Place.
        </p>

        <div className="my-6 aspect-video w-full overflow-hidden rounded-xl border border-gray-200 bg-black shadow-sm">
          <iframe
            className="h-full w-full"
            src="https://www.youtube.com/embed/acWAeFHTbUc"
            title="MLS CUP FINAL: Vancouver Whitecaps vs. New England Revolution | MLS Highlights | ESPN FC"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <h2>Verifiable Sources &amp; Further Reading</h2>
        <ul>
          <li>
            MLSsoccer.com:{' '}
            <a href="https://www.mlssoccer.com/news/champions-vancouver-whitecaps-bring-home-mls-cup-2026-title" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              CHAMPIONS: Vancouver Whitecaps bring home MLS Cup 2026 title
            </a>
          </li>
          <li>
            New England Revolution:{' '}
            <a href="https://www.revolutionsoccer.net/news/recap-revolution-fall-short-in-mls-cup-2026-with-defeat-to-vancouver-whitecaps-fc" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Recap | Revolution fall short in MLS Cup 2026 with a 1-0 defeat to Vancouver Whitecaps FC
            </a>
          </li>
          <li>
            theScore:{' '}
            <a href="https://www.thescore.com/topsn/news/3687751/whitecaps-beat-revs-to-win-mls-cup-for-1st-time" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Whitecaps beat Revs to win MLS Cup for 1st time
            </a>
          </li>
          <li>
            MLSsoccer.com:{' '}
            <a href="https://www.mlssoccer.com/playoffs/2026/bracket/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Audi 2026 MLS Cup Playoffs: Bracket, Schedule &amp; Standings
            </a>
          </li>
        </ul>
      </NewsArticle>
    </>
  );
}

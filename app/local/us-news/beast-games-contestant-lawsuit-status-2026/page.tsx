import type { Metadata } from 'next';
import { NewsArticle } from '@/components/articles/NewsArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/local/us-news/beast-games-contestant-lawsuit-status-2026';
const PAGE_URL = `https://www.objectivewire.org${SLUG}`;
const OG_IMAGE = 'https://www.objectivewire.org/thumbnails/local-us-news-beast-games-contestant-lawsuit-status-2026.jpg';

export const metadata: Metadata = {
  title: 'Did the Beast Games Contestant Lawsuit Go Anywhere? Current Court Status & 2026 Update',
  description:
    'Clarifying the Beast Games lawsuit: the contestants’ proposed class action stems from Season 1’s Las Vegas shoot, remains active in discovery as of December 2026, and has not settled.',
  keywords: [
    'Beast Games lawsuit resolved status update',
    'Contestant 1 v MrB2024 LLC',
    'Beast Games Season 1 class action lawsuit',
    'did Beast Games contestants win lawsuit',
    'Beast Games Season 2 vs Season 1 lawsuit',
    'MrBeast lawsuit December 2026 update',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Did the Beast Games Contestant Lawsuit Go Anywhere? Current Court Status & 2026 Update',
    description:
      'Clarifying the Beast Games lawsuit: the contestants’ proposed class action stems from Season 1’s Las Vegas shoot, remains active in discovery as of December 2026, and has not settled.',
    type: 'article',
    url: PAGE_URL,
    siteName: 'Objective Wire',
    authors: ['Carson Scott'],
    publishedTime: '2026-12-10T23:30:00Z',
    modifiedTime: '2026-12-10T23:30:00Z',
    section: 'Investigations',
    tags: ['Beast Games', 'MrBeast', 'Class Action', 'C.D. Cal.', 'Lawsuit', 'Labor Law'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Beast Games contestant class action lawsuit Contestant 1 v MrB2024 LLC December 2026 status',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Beast Games Lawsuit Explained: Why the Contestants’ Class Action Is Still Active in Late 2026',
    description:
      'Contestant 1 v. MrB2024, LLC remains active in federal court without a settlement or certified class as of December 2026.',
    images: [OG_IMAGE],
  },
};

export default function BeastGamesLawsuitStatusPage() {
  return (
    <>
      <NewsArticleSchema
        title="Did the Beast Games Contestant Lawsuit Go Anywhere? Current Court Status & 2026 Update"
        description="Clarifying the Beast Games lawsuit: the contestants’ proposed class action stems from Season 1’s Las Vegas shoot, remains active in discovery as of December 2026, and has not settled."
        author="Carson Scott"
        authorUrl="https://www.objectivewire.org/authors/carson-scott"
        publishedTime="2026-12-10T23:30:00Z"
        modifiedTime="2026-12-10T23:30:00Z"
        articleUrl={PAGE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Investigations"
        keywords={[
          'Beast Games lawsuit resolved status update',
          'Contestant 1 v MrB2024 LLC',
          'Beast Games Season 1 class action lawsuit',
          'MrBeast lawsuit December 2026 update',
        ]}
      />

      <NewsArticle
        title="Unsettled in Discovery: What Actually Happened to the Beast Games Contestants’ Lawsuit?"
        subtitle="As Beast Games: World Champions (Season 3) prepares to premiere on December 16, 2026, the Season 1 contestants’ proposed federal class action (Contestant 1 v. MrB2024, LLC) remains active in discovery—distinct from a separate former-employee suit that settled November 30."
        category="Investigations"
        categoryColor="red"
        topicTag="investigations"
        publishDate="December 10, 2026"
        readTime="5 min read"
        author={{
          name: 'Carson Scott',
          role: 'Chief Investigative Writer, Objective Wire',
          authorSlug: 'carson-scott',
        }}
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'U.S. Investigations', item: '/local/us-news' },
          { name: 'Beast Games Lawsuit Update', item: SLUG },
        ]}
        keyTakeaways={[
          'The proposed contestant class action (Contestant 1, et al. v. MrB2024, LLC, et al., C.D. Cal. 2:25-cv-03051) originated from Season 1’s July 2024 Las Vegas preliminary shoot, not Season 2.',
          'As of December 2026, the lawsuit has NOT settled: no class has been certified, no liability has been established, and defense motions to stay proceedings were taken under submission in Oct./Nov. 2026.',
          'Reports of a "MrBeast lawsuit" settling on November 30, 2026 referred to a separate April 2026 former social media manager workplace suit (Mavromatis), not the contestant class action.',
          'Season 2 did not trigger a new contestant class action, and Beast Industries signed an IATSE union agreement ahead of Season 3.',
        ]}
        keyTakeawaysColor="red"
        faqItems={[
          {
            question: 'Was the Beast Games contestant lawsuit settled?',
            answer:
              'No. As of December 2026, Contestant 1, et al. v. MrB2024, LLC, et al. remains active in the U.S. District Court for the Central District of California with no certified class and no settlement fund. A separate former-employee lawsuit settled on November 30, 2026.',
          },
          {
            question: 'Which season of Beast Games is the lawsuit about?',
            answer:
              'The lawsuit stems exclusively from Season 1’s July 18, 2024 preliminary shoot at Allegiant Stadium in Las Vegas, not Season 2 or Season 3.',
          },
        ]}
        tags={['Beast Games', 'MrBeast', 'Class Action', 'C.D. Cal.', 'Lawsuit', 'Labor Law']}
        slug="beast-games-contestant-lawsuit-status-2026"
        url={PAGE_URL}
        thumbnail={{
          src: OG_IMAGE,
          alt: 'Beast Games contestant class action lawsuit Contestant 1 v MrB2024 LLC December 2026 status',
        }}
        sidebarMedia={[
          {
            type: 'link',
            title: 'PacerMonitor: Contestant 1 v. MRB2024, LLC (2:25-cv-03051)',
            url: 'https://www.pacermonitor.com/public/case/57568458/Contestant_1,_a_California_Resident_et_al_v_MRB2024,_LLC_et_al',
            source: 'PacerMonitor Federal Docket',
          },
          {
            type: 'link',
            title: 'Settlement Insight: Beast Games Class Action vs. Ex-Executive Suit',
            url: 'https://settlementinsight.com/mrbeast-lawsuit',
            source: 'Settlement Insight',
          },
          {
            type: 'link',
            title: 'OpenClassActions: Beast Games Contestant Class Action Overview',
            url: 'https://openclassactions.com/lawsuits/beast-games-contestant-class-action-lawsuit.php',
            source: 'OpenClassActions',
          },
        ]}
      >
        <p className="lead font-medium text-lg text-neutral-800 dark:text-neutral-200">
          <strong>LOS ANGELES</strong> — As <em>Beast Games: World Champions</em> (Season 3) prepares to premiere on Prime Video on December 16, 2026, viewers frequently ask whether the high-profile class-action lawsuit brought by contestants over set conditions was ever resolved—and whether it stemmed from Season 1 or Season 2.
        </p>

        <p>
          Two key points clarify the record: first, the group contestant lawsuit actually originated from <strong>Season 1&apos;s July 2024 preliminary shoot in Las Vegas</strong> (not Season 2); second, <strong>it has not been resolved or settled</strong>. As of December 2026, the proposed class action remains active in court, caught in prolonged procedural motions and early discovery without a certified class or payout fund.
        </p>

        <h2>Beast Games Litigation Ledger (December 2026 Status)</h2>
        <p>
          Confusion often arises because multiple separate lawsuits involving Jimmy &ldquo;MrBeast&rdquo; Donaldson and his companies have made headlines between 2024 and late 2026—including a separate former-employee lawsuit that did settle on November 30, 2026.
        </p>

        <div className="my-8 rounded-xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <h3 className="text-sm font-bold uppercase tracking-wider text-red-600 dark:text-red-400 mb-4">
            Beast Games Contestant Class Action Matrix
          </h3>
          <pre className="font-mono text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 overflow-x-auto whitespace-pre p-2 leading-relaxed">
{`BEAST GAMES CONTESTANT CLASS ACTION MATRIX
├── Case Title & Docket     │ Contestant 1, et al. v. MrB2024, LLC, et al. (L.A. 24STCV24042 -> C.D. Cal. 2:25-cv-03051)
├── Season Involved         │ Season 1 (July 2024 Las Vegas preliminary round at Allegiant Stadium)
├── Plaintiffs & Defendants │ Six anonymous contestants vs. MrB2024, LLC, Off One's Base, LLC & Amazon Alternative, LLC
├── Current Status (Dec 26) │ Active / Unresolved — No settlement or certified class; stay motions under submission
└── Separate Case (Closed)  │ Former social media manager harassment/FMLA suit (Mavromatis) settled Nov. 30, 2026`}
          </pre>
        </div>

        <h2>1. Did It Go Anywhere? Current Court Status &amp; Roadblocks</h2>
        <p>
          Rather than delivering a quick settlement or dismissal, the contestants&apos; lawsuit has moved slowly through California state and federal courts for more than two years:
        </p>
        <p className="font-mono text-xs sm:text-sm bg-gray-100 rounded-lg px-4 py-3 text-gray-800">
          <strong>Litigation Timeline:</strong> [Sept. 16, 2024: Suit Filed in L.A.] ➔ [April 2025: Removed to Federal Court] ➔ [May 2025: MysticArt Dismissed] ➔ [April–June 2026: Answers &amp; Discovery Plan] ➔ [Nov. 2026: Stay Motions Under Submission]
        </p>
        <ul>
          <li>
            <strong>Removed to Federal Court:</strong> Filed in Los Angeles County Superior Court on September 16, 2024 by five unnamed contestants (later expanded to six), the case was removed to the U.S. District Court for the Central District of California in April 2025 under Judge Cynthia Valenzuela. Casting firm MysticArt Pictures was dismissed on May 10, 2025.
          </li>
          <li>
            <strong>No Certified Class or Settlement Yet:</strong> Defendants MrB2024, LLC, Off One&apos;s Base, LLC, and Amazon Alternative, LLC formally answered the complaint in April 2026 and entered a court-ordered discovery planning phase in June 2026. By November 2026, the court took defense motions to stay all proceedings under submission—meaning no class has been certified, no liability has been established, and no settlement fund exists.
          </li>
          <li>
            <strong>Why People Think It Settled:</strong> Headlines in early December 2026 reported that a &ldquo;MrBeast lawsuit&rdquo; settled on November 30, 2026—referring to a separate April 2026 workplace lawsuit filed by a former Beast Industries social media manager, which settled via private mediation while the Beast Games contestant class action remained open.
          </li>
        </ul>

        <h2>2. What Did the Contestants Sue Over? (Season 1 vs. Season 2)</h2>
        <p>
          The lawsuit centers exclusively on the July 18, 2024 preliminary shoot in Las Vegas, where 2,000 contestants competed for 1,000 spots before production moved to Toronto:
        </p>
        <ul>
          <li>
            <strong>Set Conditions &amp; Medical Access:</strong> Plaintiffs alleged inadequate food and water, lack of timely medical care for injuries, delayed access to prescription medications, and failure to provide basic hygiene supplies while personal belongings were confiscated.
          </li>
          <li>
            <strong>Wage &amp; Tax-Credit Claims:</strong> The suit alleged participants were misclassified as volunteers rather than employees—depriving them of minimum wage and overtime—to help production qualify for Nevada tax incentives, alongside claims of a hostile environment and sexual harassment.
          </li>
          <li>
            <strong>What Happened in Seasons 2 &amp; 3:</strong> While Season 2 faced isolated media scrutiny over minor on-set scrapes during its strength-versus-intelligence challenges, it did not trigger a new contestant class action. By Season 3 (<em>Beast Games: World Champions</em>), Beast Industries instituted formal culture reviews and signed a historic IATSE union agreement in North Carolina ahead of filming.
          </li>
        </ul>

        <h2>Verifiable Sources &amp; Further Reading</h2>
        <ul>
          <li>
            Federal Court Docket Tracker:{' '}
            <a href="https://www.pacermonitor.com/public/case/57568458/Contestant_1,_a_California_Resident_et_al_v_MRB2024,_LLC_et_al" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              PacerMonitor: Contestant 1, a California Resident et al v. MRB2024, LLC et al (2:25-cv-03051)
            </a>
          </li>
          <li>
            December 2026 Litigation Status:{' '}
            <a href="https://settlementinsight.com/mrbeast-lawsuit" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Settlement Insight: MrBeast Lawsuit — Beast Games Class Action and Ex-Executive Suit
            </a>
          </li>
          <li>
            Class Action Case Overview:{' '}
            <a href="https://openclassactions.com/lawsuits/beast-games-contestant-class-action-lawsuit.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              OpenClassActions: Beast Games Lawsuit — MrBeast &amp; Amazon Contestant Suit
            </a>
          </li>
          <li>
            Case Background &amp; Filings:{' '}
            <a href="https://en.wikipedia.org/wiki/Beast_Games_lawsuit" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Wikipedia: Beast Games Lawsuit Archive
            </a>
          </li>
        </ul>
      </NewsArticle>
    </>
  );
}

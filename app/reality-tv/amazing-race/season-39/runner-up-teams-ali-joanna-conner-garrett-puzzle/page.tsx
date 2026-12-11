import type { Metadata } from 'next';
import Link from 'next/link';
import { NewsArticle } from '@/components/articles/NewsArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/reality-tv/amazing-race/season-39/runner-up-teams-ali-joanna-conner-garrett-puzzle';
const ARTICLE_URL = `https://www.objectivewire.com${SLUG}`;
const OG_IMAGE = '/thumbnails/reality-tv-amazing-race-season-39-runner-up-teams-ali-joanna-conner-garrett-puzzle.jpg';

export const metadata: Metadata = {
  title: 'Minutes From $1 Million: Inside the Finale Heartbreak of The Amazing Race Season 39’s Two Runner-Up Teams',
  description:
    "Following The Amazing Race Season 39 finale and CBS's Season 40 renewal, runners-up Ali Krieger & Joanna Lohman and Conner Wilson & Garrett McGuire reveal what went wrong on the final beach puzzle—amid a fan petition demanding rule changes.",
  keywords: [
    'The Amazing Race Season 39 runner up teams Ali Krieger Joanna Lohman Conner Garrett',
    'Ali Krieger Joanna Lohman Amazing Race finale interview',
    'Conner Wilson Garrett McGuire puzzle disaster',
    'The Amazing Race Season 40 renewal non-celebrity',
    'The Amazing Race rule changes petition December 2026',
    'Turtle Bay Oahu compass puzzle breakdown',
  ],
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    title: 'Minutes From $1 Million: Inside the Finale Heartbreak of The Amazing Race Season 39’s Two Runner-Up Teams',
    description:
      "Following The Amazing Race Season 39 finale and CBS's Season 40 renewal, runners-up Ali Krieger & Joanna Lohman and Conner Wilson & Garrett McGuire reveal what went wrong on the final beach puzzle—amid a fan petition demanding rule changes.",
    type: 'article',
    url: ARTICLE_URL,
    siteName: 'Objective Wire',
    authors: ['Jack Sterling'],
    publishedTime: '2026-12-10T20:00:00Z',
    modifiedTime: '2026-12-10T20:00:00Z',
    section: 'Entertainment',
    tags: ['The Amazing Race', 'Season 39', 'Ali Krieger', 'Joanna Lohman', 'Conner Wilson', 'Garrett McGuire', 'Season 40'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Ali Krieger, Joanna Lohman, Conner Wilson, and Garrett McGuire Amazing Race Season 39 runner-up breakdown',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Amazing Race Season 39 Runners-Up Speak Out: How a Compass Puzzle Cost Ali & Joanna and Conner & Garrett the Win',
    description:
      'Ali Krieger & Joanna Lohman and Conner Wilson & Garrett McGuire break down the Turtle Bay compass puzzle mistake amid a Season 40 rule-change petition.',
    images: [OG_IMAGE],
  },
};

export default function AmazingRace39RunnersUpPage() {
  return (
    <>
      <NewsArticleSchema
        title="Minutes From $1 Million: Inside the Finale Heartbreak of The Amazing Race Season 39’s Two Runner-Up Teams"
        description="Following The Amazing Race Season 39 finale and CBS's Season 40 renewal, runners-up Ali Krieger & Joanna Lohman and Conner Wilson & Garrett McGuire reveal what went wrong on the final beach puzzle—amid a fan petition demanding rule changes."
        author="Jack Sterling"
        authorUrl="https://www.objectivewire.org/authors/jack-sterling"
        publishedTime="2026-12-10T20:00:00Z"
        modifiedTime="2026-12-10T20:00:00Z"
        articleUrl={ARTICLE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Entertainment"
        keywords={[
          'The Amazing Race Season 39 runner up teams Ali Krieger Joanna Lohman Conner Garrett',
          'Ali Krieger Joanna Lohman Amazing Race finale interview',
          'Conner Wilson Garrett McGuire puzzle disaster',
          'The Amazing Race Season 40 renewal',
        ]}
      />

      <NewsArticle
        title="Minutes From $1 Million: How a Final Compass Puzzle Undid The Amazing Race Season 39’s Two Runner-Up Teams"
        subtitle="In post-finale interviews following CBS’s Season 40 renewal, runners-up Ali Krieger & Joanna Lohman and Conner Wilson & Garrett McGuire explained the exact Turtle Bay compass puzzle mistakes that cost them the $1 million title—as fans launched a petition demanding stricter anti-copying rules."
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
          { name: 'Runners-Up Breakdown', item: SLUG },
        ]}
        keyTakeaways={[
          'Ali Krieger & Joanna Lohman (2nd place, Legs 2 & 7 winners) missed the Hawaiian directional text printed on the compass puzzle pieces and dug blindly on the sand before retracing Javi & Erin’s footsteps.',
          'Conner Wilson & Garrett McGuire (3rd place, Leg 10 winners) assembled the compass puzzle first, but misread how the final arrow piece oriented the directions.',
          'CBS officially renewed The Amazing Race for Season 40 with everyday non-celebrity contestants.',
          'Fans launched a Change.org petition on Dec. 9–10 urging producers to ban inter-team answer-sharing and copying ahead of Season 40.',
        ]}
        keyTakeawaysColor="purple"
        faqItems={[
          {
            question: 'What mistake cost Ali Krieger and Joanna Lohman first place in The Amazing Race Season 39 finale?',
            answer:
              'Lohman revealed they assembled the final compass puzzle so quickly that they never read the Hawaiian directional text ("kabuki" and "chibuki") printed across the pieces, leading them to dig blindly on the beach before retracing Javi and Erin’s footprints.',
          },
          {
            question: 'Will The Amazing Race Season 40 feature celebrities or everyday contestants?',
            answer:
              'CBS officially renewed The Amazing Race for Season 40 and confirmed it will stick with everyday, non-celebrity applicants.',
          },
        ]}
        tags={['The Amazing Race', 'Season 39', 'Ali Krieger', 'Joanna Lohman', 'Conner Wilson', 'Garrett McGuire', 'Season 40']}
        slug="runner-up-teams-ali-joanna-conner-garrett-puzzle"
        url={ARTICLE_URL}
        thumbnail={{
          src: OG_IMAGE,
          alt: 'Ali Krieger, Joanna Lohman, Conner Wilson, and Garrett McGuire Amazing Race Season 39 runner-up breakdown',
        }}
        sidebarMedia={[
          {
            type: 'link',
            title: "Ali & Joanna on Why They Didn't Hide Pro Athlete Past & Final Puzzle Struggle",
            url: 'https://www.tvinsider.com/1325523/the-amazing-race-2026-ali-krieger-joanna-lohman-soccer-final-puzzle-interview/',
            source: 'TV Insider',
          },
          {
            type: 'link',
            title: 'Conner Wilson and Garrett McGuire Reveal What Really Cost Them the Win',
            url: 'https://parade.com/tv/the-amazing-race-39-conner-wilson-garrett-mcguire-finale-runner-up-interview',
            source: 'Parade',
          },
          {
            type: 'link',
            title: 'Petition: Review and Change Rules for Fairness in The Amazing Race',
            url: 'https://www.change.org/p/review-and-change-rules-for-fairness-in-the-amazing-race',
            source: 'Change.org',
          },
        ]}
      >
        <p className="lead font-medium text-lg text-gray-800">
          <strong>HONOLULU</strong> — When <strong>The Amazing Race Season 39</strong> wrapped up its finale on December 9, 2026, Fort Lauderdale couple <Link href="/reality-tv/amazing-race/season-39/finale-winners-javi-erin" className="text-purple-700 font-semibold hover:underline">Javi Vintimilla and Erin Taylor walked away with the $1 million check</Link>—but for the two runner-up teams left standing on the sand at Oahu&apos;s Turtle Bay, the loss came down to a single misunderstood compass puzzle and a frantic blind dig on the beach.
        </p>

        <p>
          In post-finale interviews following CBS&apos;s official renewal of the franchise for <strong>Season 40</strong> (which will stick with everyday contestants rather than a celebrity cast), second-place finishers <strong>Ali Krieger</strong> and <strong>Joanna Lohman</strong> and third-place childhood friends <strong>Conner Wilson</strong> and <strong>Garrett McGuire</strong> broke down the exact mistakes that cost them the title—even as frustrated viewers launched a Change.org petition demanding stricter rules against answer-sharing ahead of next season.
        </p>

        <h2>Season 39 Runner-Up &amp; Post-Finale Ledger</h2>
        <p>
          Both runner-up teams entered the Oahu finale as legitimate frontrunners, having combined for three leg wins across the 25,000-mile route before stumbling on the closing Route Info task.
        </p>

        <div className="my-8 rounded-xl border border-purple-200 bg-purple-50/50 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-purple-800 mb-3">
            The Amazing Race Season 39 Runner-Up Fact Sheet
          </h3>
          <pre className="font-mono text-xs sm:text-sm text-gray-800 overflow-x-auto whitespace-pre leading-relaxed">
{`THE AMAZING RACE SEASON 39 RUNNER-UP FACT SHEET
├── 2nd Place (Runners-Up) │ Ali Krieger & Joanna Lohman (Former USWNT Soccer Teammates | Won Legs 2 & 7)
├── 3rd Place              │ Conner Wilson & Garrett McGuire (Childhood Friends | Won Leg 10)
├── Deciding Mistake       │ Misreading the final compass puzzle's Hawaiian directional clues & arrow piece
├── Franchise Renewal      │ CBS officially renewed The Amazing Race for Season 40 (non-celebrity cast)
└── Fan Backlash           │ Change.org petition launched Dec. 9–10 demanding bans on answer-sharing`}
          </pre>
        </div>

        <h2>1. Second Place: Ali Krieger and Joanna Lohman&apos;s Blind Dig &amp; Footrace Heartbreak</h2>
        <p>
          Entering the season as the only contestants with public profiles, two-time World Cup champion Ali Krieger and former U.S. Women&apos;s National Team teammate Joanna Lohman refused to hide their athletic backgrounds, winning Legs 2 and 7 and surging through Oahu&apos;s physical tasks.
        </p>
        <p className="font-mono text-xs sm:text-sm bg-gray-100 rounded-lg px-4 py-3 text-gray-800">
          <strong>Ali &amp; Joanna&apos;s Final-Task Breakdown:</strong> [Completed Surfboard Relay] ➔ [Assembled Compass Puzzle Without Reading Text] ➔ [Copied Conner &amp; Garrett&apos;s Digging Area] ➔ [Retraced Javi &amp; Erin&apos;s Footsteps for 2nd]
        </p>
        <ul>
          <li>
            <strong>Missing the Puzzle&apos;s Text Clues:</strong> Speaking after the finale, Lohman revealed that she and Krieger were moving so fast while assembling the final puzzle that they never looked down to read the words printed across the pieces—leaving them baffled by the Hawaiian directional instructions (&ldquo;kabuki&rdquo; and &ldquo;chibuki&rdquo;) once the final arrow piece clicked into place.
          </li>
          <li>
            <strong>Digging Blindly on the Beach:</strong> Rather than using the completed compass to pace out the exact coordinates, Krieger and Lohman assumed the task was simply an open beach dig after spotting Conner and Garrett already shoveling sand. They paced the area three separate times and dug blindly until Vintimilla and Taylor uncovered the buried sea turtle marker.
          </li>
          <li>
            <strong>Retracing the Winners&apos; Steps:</strong> Knowing they could outrun either team in a straight sprint to host Phil Keoghan, Krieger and Lohman quickly retraced Javi and Erin&apos;s footprints in the sand to locate their own marker—finishing just minutes behind in second place. Lohman admitted watching the finale back brought her to tears over how close they came to becoming an all-female championship pair.
          </li>
        </ul>

        <h2>2. Third Place: Conner Wilson and Garrett McGuire&apos;s Puzzle Collapse</h2>
        <p>
          For childhood best friends Conner Wilson and Garrett McGuire—who won Leg 10 in Australia and pulled off a dramatic navigation comeback in Leg 11—the finale was theirs to lose right up until the final minutes:
        </p>
        <ul>
          <li>
            <strong>Finishing the Puzzle First—Then Stalling:</strong> Conner and Garrett actually assembled the final compass puzzle before both Erin &amp; Javi and Ali &amp; Joanna. However, the duo misread how the final arrow piece oriented the compass directions, sending them digging in the wrong section of the beach while their lead evaporated.
          </li>
          <li>
            <strong>Why They U-Turned to Shake Erin and Javi:</strong> Reflecting on the leg after the broadcast, Wilson and McGuire also explained their mid-leg decision to pull a sharp highway U-turn to lose Vintimilla and Taylor&apos;s tail—noting they wanted to force every team to navigate Oahu independently rather than letting opponents draft off their route knowledge.
          </li>
          <li>
            <strong>Jumping Into the Ocean:</strong> Watching both rival teams uncover their markers and sprint to the mat, Wilson and McGuire accepted third place in stride—celebrating the end of their global road trip by running straight into the Pacific Ocean at Turtle Bay.
          </li>
        </ul>

        <h2>3. Season 40 Renewal &amp; Fan Petition Demanding Rule Changes</h2>
        <p>
          While CBS confirmed that <strong>The Amazing Race Season 40</strong> will retain its traditional format of everyday applicants rather than pivoting to a celebrity edition, the finale sparked immediate pushback from longtime viewers online.
        </p>
        <p>
          Within hours of the December 9 broadcast, fans flooded Reddit and launched a Change.org petition titled <em>&ldquo;Review and change rules for fairness in The Amazing Race,&rdquo;</em> arguing that rampant alliance sharing and copying off rival teams during tasks—including teams watching where opponents dug during the final beach challenge—undermined the competitive integrity of Season 39. Petitioners are urging CBS producers to enforce stricter anti-collusion and anti-copying rules when Season 40 begins filming.
        </p>

        <h2>Verifiable Sources &amp; Further Reading</h2>
        <ul>
          <li>
            TV Insider (Ali &amp; Joanna Interview):{' '}
            <a href="https://www.tvinsider.com/1325523/the-amazing-race-2026-ali-krieger-joanna-lohman-soccer-final-puzzle-interview/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              &apos;Amazing Race&apos;s Ali &amp; Joanna on Why They Didn&apos;t Hide Pro Athlete Past &amp; Final Puzzle Struggle
            </a>
          </li>
          <li>
            Parade Magazine (Conner &amp; Garrett Interview):{' '}
            <a href="https://parade.com/tv/the-amazing-race-39-conner-wilson-garrett-mcguire-finale-runner-up-interview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              &apos;The Amazing Race&apos;s Conner Wilson and Garrett McGuire Reveal What Really Cost Them the Win
            </a>
          </li>
          <li>
            Change.org Fan Petition:{' '}
            <a href="https://www.change.org/p/review-and-change-rules-for-fairness-in-the-amazing-race" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Review and Change Rules for Fairness in The Amazing Race
            </a>
          </li>
          <li>
            Soap Opera Spy Coverage:{' '}
            <a href="https://www.soapoperaspy.com/2026/the-amazing-race-fans-demand-rule-changes-petition-launched/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              &apos;The Amazing Race&apos; Fans Demand Rule Changes – Petition Launched
            </a>
          </li>
        </ul>
      </NewsArticle>
    </>
  );
}

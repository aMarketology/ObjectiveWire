import type { Metadata } from 'next';
import Link from 'next/link';
import { NewsArticle } from '@/components/articles/NewsArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/premier-league/january-2027-transfer-window-preview-rules-targets';
const ARTICLE_URL = `https://www.objectivewire.com${SLUG}`;
const OG_IMAGE = '/thumbnails/premier-league-january-2027-transfer-window-preview-rules-targets.jpg';

export const metadata: Metadata = {
  title: 'Premier League January 2027 Transfer Window Preview: Dates, New Financial Rules, and Every Big Club’s Top Targets',
  description:
    'The Premier League January 2027 transfer window opens January 1 under new Squad Cost Ratio rules. Explore the deadline, Manchester City’s looming appeal, and top targets for Arsenal, Man Utd, Liverpool, and more.',
  keywords: [
    'Premier League January 2027 transfer window preview',
    'Premier League transfer window dates 2027',
    'Arsenal Antonio Nusa transfer',
    'Manchester United Lewis Hall Ivan Toney',
    'Manchester City appeal transfer embargo',
    'Liverpool Lamine Camara',
    'Premier League Squad Cost Ratio SCR rules',
  ],
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    title: 'Premier League January 2027 Transfer Window Preview: Dates, New Financial Rules, and Every Big Club’s Top Targets',
    description:
      'The Premier League January 2027 transfer window opens January 1 under new Squad Cost Ratio rules. Explore the deadline, Manchester City’s looming appeal, and top targets for Arsenal, Man Utd, Liverpool, and more.',
    type: 'article',
    url: ARTICLE_URL,
    siteName: 'Objective Wire',
    authors: ['Jack Brennan'],
    publishedTime: '2026-12-31T12:00:00Z',
    modifiedTime: '2026-12-31T12:00:00Z',
    section: 'Sports',
    tags: ['Premier League', 'Transfer Window', 'Arsenal', 'Manchester United', 'Manchester City', 'Liverpool', 'SCR'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Premier League January 2027 transfer window preview, SCR rules, and top club targets',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Opening Jan. 1: The Biggest Storylines, Bidding Wars, and Club Priorities for the 2027 Premier League Winter Window',
    description:
      'From the new 85% Squad Cost Ratio rules to Manchester City’s 30-day appeal verdict and multi-club battles for Alex Scott and Lamine Camara.',
    images: [OG_IMAGE],
  },
};

export default function PremierLeagueJan2027TransferPreviewPage() {
  return (
    <>
      <NewsArticleSchema
        title="Premier League January 2027 Transfer Window Preview: Dates, New Financial Rules, and Every Big Club’s Top Targets"
        description="The Premier League January 2027 transfer window opens January 1 under new Squad Cost Ratio rules. Explore the deadline, Manchester City’s looming appeal, and top targets for Arsenal, Man Utd, Liverpool, and more."
        author="Jack Brennan"
        authorUrl="https://www.objectivewire.org/authors/jack-brennan"
        publishedTime="2026-12-31T12:00:00Z"
        modifiedTime="2026-12-31T12:00:00Z"
        articleUrl={ARTICLE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Sports"
        keywords={[
          'Premier League January 2027 transfer window preview',
          'Premier League transfer window dates 2027',
          'Arsenal Antonio Nusa transfer',
          'Manchester United Lewis Hall Ivan Toney',
          'Premier League Squad Cost Ratio SCR rules',
        ]}
      />

      <NewsArticle
        title="Premier League January 2027 Transfer Window Preview: Dates, New Financial Rules, and Every Big Club’s Top Targets"
        subtitle="Opening Thursday, January 1, 2027 under the Premier League’s new 85% Squad Cost Ratio framework, this winter window brings a looming Manchester City appeal verdict and fierce multi-club bidding wars."
        category="Premier League"
        categoryColor="purple"
        topicTag="sports"
        publishDate="December 31, 2026"
        readTime="6 min read"
        author={{
          name: 'Jack Brennan',
          role: 'Sports & Investigations Reporter, Objective Wire',
          authorSlug: 'jack-brennan',
        }}
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Premier League', item: '/premier-league' },
          { name: 'January 2027 Transfer Window Preview', item: SLUG },
        ]}
        keyTakeaways={[
          'The Premier League January 2027 transfer window opens Thursday, January 1 and closes Monday, February 1 at 5:00 p.m. CST (23:00 GMT) with a two-hour deal-sheet grace period.',
          'Clubs now operate under the new Squad Cost Ratio (SCR) and Sustainability and Systemic Resilience (SSR) rules, imposing a base 85% squad-cost threshold tied to revenue and net player-sale profit.',
          'Manchester City’s winter strategy hinges on a pending financial appeal verdict due within 30 days, which could trigger mid-window sanctions including transfer embargoes.',
          'Headline club targets include RB Leipzig’s Antonio Nusa (Arsenal), Newcastle’s Lewis Hall & Ivan Toney (Man Utd), Monaco’s Lamine Camara (Liverpool), and Bournemouth’s Alex Scott.',
        ]}
        keyTakeawaysColor="purple"
        faqItems={[
          {
            question: 'When does the Premier League January 2027 transfer window open and close?',
            answer:
              'The January 2027 Premier League transfer window opens on Thursday, January 1, 2027 and closes on Monday, February 1, 2027 at 23:00 GMT (5:00 p.m. CST), with a two-hour deal-sheet grace period.',
          },
          {
            question: 'What are the new Premier League Squad Cost Ratio (SCR) rules?',
            answer:
              'Replacing the old PSR framework, Squad Cost Ratio (SCR) and Sustainability and Systemic Resilience (SSR) measure clubs against a base 85% squad-cost threshold tied directly to relevant income and net player-sale profit.',
          },
          {
            question: 'Why is Manchester City’s January 2027 window uncertain?',
            answer:
              'Manchester City is awaiting a verdict on its pending financial rule-breach appeal within 30 days, meaning potential sanctions—including transfer embargoes—could arrive mid-window.',
          },
        ]}
        tags={['Premier League', 'Transfer Window', 'Arsenal', 'Manchester United', 'Manchester City', 'Liverpool', 'SCR']}
        slug="january-2027-transfer-window-preview-rules-targets"
        url={ARTICLE_URL}
        thumbnail={{
          src: OG_IMAGE,
          alt: 'Premier League January 2027 transfer window preview, SCR rules, and top club targets',
        }}
        sidebarMedia={[
          {
            type: 'youtube',
            title: 'Latest Confirmed Transfer News Ahead of January Transfer Window 2027',
            url: 'https://www.youtube.com/watch?v=T1KY6QnsoLg',
            source: 'Football Data',
          },
          {
            type: 'link',
            title: 'Premier League: January 2027 Transfer Window — All You Need to Know',
            url: 'https://www.premierleague.com/en/news/4508636/january-2027-transfer-window-all-you-need-to-know',
            source: 'Premier League',
          },
          {
            type: 'link',
            title: 'Sky Sports: What Every Club Plans to Do in the 2027 January Window',
            url: 'https://www.skysports.com/football/news/13626605/premier-league-transfer-news-what-every-club-plans-to-do-in-the-2027-january-window',
            source: 'Sky Sports',
          },
          {
            type: 'link',
            title: 'Compound Research: January Transfer Window 2027 Spending Rules Explained',
            url: 'https://compound.ie/sport/football/january-transfer-window-2027-spending-rules/',
            source: 'Compound Research',
          },
        ]}
      >
        <p className="lead font-medium text-lg text-gray-800">
          The 2026/27 Premier League season has reached its halfway point, and the mid-season scramble for reinforcements is officially two days away. Opening on <strong>Thursday, January 1, 2027</strong>, and running until <strong>Monday, February 1, 2027, at 5:00 p.m. CST (23:00 GMT)</strong>—with a two-hour deal-sheet grace period for last-minute paperwork—this winter window arrives with higher stakes than usual.
        </p>

        <p>
          Between a brand-new financial rulebook, a looming verdict that could rock Manchester City, and fierce multi-club bidding wars for Europe&apos;s breakout stars, here is everything you need to know ahead of the January 2027 transfer window.
        </p>

        <h2>New Rules of the Game: Squad Cost Ratio (SCR)</h2>
        <p>
          January 2027 operates under the Premier League&apos;s overhauled financial framework: <strong>Squad Cost Ratio (SCR)</strong> and <strong>Sustainability and Systemic Resilience (SSR)</strong>.
        </p>
        <p>
          Rather than the old PSR system, clubs are now measured against a <strong>base 85% squad-cost threshold</strong> tied directly to relevant income and net player-sale profit. Because wages, amortization, and liquidity tests all factor into spending headroom, several clubs—including Aston Villa and Liverpool—will likely need to sanction outgoings before making major winter splashes.
        </p>

        <h2>The Biggest Storylines &amp; Club Priorities</h2>
        <ul>
          <li>
            <strong>Arsenal (Mikel Arteta):</strong> After missing out on Morgan Rogers, Vinicius Junior, and Julian Alvarez over the summer, Arsenal&apos;s top priority is reinforcing their forward line—especially on the left wing. They are stepping up interest in RB Leipzig&apos;s <strong>Antonio Nusa</strong> (10 goals and 10 assists in 23 appearances this season), though prying him away mid-season without a release clause would likely require a club-record fee. Brentford&apos;s <strong>Kevin Schade</strong> and Bournemouth&apos;s <strong>Alex Scott</strong> are also on the shortlist.
          </li>
          <li>
            <strong>Manchester United (Mauricio Pochettino):</strong> Operating without a director of football following Jason Wilcox&apos;s departure, United view this window as pivotal. Left-back, centre-back, and striker are the urgent priorities, with the club exploring pulling summer funds forward to pursue Newcastle&apos;s <strong>Lewis Hall</strong> or Fulham&apos;s <strong>Antonee Robinson</strong>. Up front, <strong>Ivan Toney</strong> (Al-Ahli) and <strong>Jean-Philippe Mateta</strong> (Crystal Palace—who are determined not to sell) are key names, while Joshua Zirkzee could depart if a new No. 9 arrives.
          </li>
          <li>
            <strong>Manchester City (Enzo Maresca):</strong> City&apos;s entire winter strategy is shadowed by their pending appeal over financial rule breaches, with a verdict due within 30 days—meaning potential sanctions, including transfer embargoes, could land mid-window. On the pitch, City want a backup striker to Erling Haaland and a young right-back, monitoring Bournemouth&apos;s <strong>Eli Junior Kroupi</strong> (valued at £120m+ in January) and Feyenoord&apos;s <strong>Givairo Read</strong>, while Rayan Aït-Nouri draws interest from Atlético Madrid and Roma.
          </li>
          <li>
            <strong>Liverpool (Andoni Iraola):</strong> Liverpool&apos;s hunt for a defensive midfielder has intensified, with Monaco&apos;s <strong>Lamine Camara</strong> emerging as a serious target. Alongside potential sales to fund mid-season moves, Anfield faces major contract calls with Alisson (who has confirmed talks and intends to stay) and Virgil van Dijk both out of contract this summer, while Federico Chiesa attracts interest from Italy.
          </li>
          <li>
            <strong>Tottenham Hotspur (Roberto De Zerbi):</strong> With Dominic Solanke battling fitness issues, Spurs need attacking firepower. They have been linked with Espanyol&apos;s <strong>Roberto Fernández</strong> (who carries a ~£29m release clause) and Bournemouth&apos;s <strong>Eli Junior Kroupi</strong>, while sporting director Johan Lange confirmed Spurs hold a matching clause on former striker <strong>Will Lankshear</strong>, who has netted 16 goals in 18 Championship games for Middlesbrough.
          </li>
          <li>
            <strong>Chelsea (Xabi Alonso):</strong> While Chelsea have agreed on long-term targets—including Bayer Leverkusen defender <strong>Jarell Quansah</strong>, <strong>Alex Scott</strong>, and <strong>Lamine Camara</strong>—they do not plan to be heavily active in January. Outgoings could dominate instead, with Ipswich Town eyeing goalkeepers Mike Penders and Filip Jørgensen.
          </li>
        </ul>

        <h2>Top January 2027 Transfer Battles to Watch</h2>
        <div className="my-8 not-prose overflow-x-auto rounded-xl border border-purple-200 shadow-sm">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-purple-800 text-white">
                <th className="px-4 py-3 text-left font-bold">Player</th>
                <th className="px-4 py-3 text-left font-bold">Current Club</th>
                <th className="px-4 py-3 text-left font-bold">Position</th>
                <th className="px-4 py-3 text-left font-bold">Premier League Clubs Linked</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-100 bg-white">
              <tr>
                <td className="px-4 py-2.5 font-semibold text-gray-900">Alex Scott</td>
                <td className="px-4 py-2.5 text-gray-700">Bournemouth</td>
                <td className="px-4 py-2.5 text-gray-700">Midfielder</td>
                <td className="px-4 py-2.5 text-gray-800">Arsenal, Chelsea, Liverpool</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-gray-900">Ivan Toney</td>
                <td className="px-4 py-2.5 text-gray-700">Al-Ahli</td>
                <td className="px-4 py-2.5 text-gray-700">Striker</td>
                <td className="px-4 py-2.5 text-gray-800">Manchester United, Newcastle United</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-gray-900">Roberto Fernández</td>
                <td className="px-4 py-2.5 text-gray-700">Espanyol</td>
                <td className="px-4 py-2.5 text-gray-700">Striker</td>
                <td className="px-4 py-2.5 text-gray-800">Manchester United, Everton, Tottenham</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-gray-900">Lamine Camara</td>
                <td className="px-4 py-2.5 text-gray-700">Monaco</td>
                <td className="px-4 py-2.5 text-gray-700">Defensive Midfielder</td>
                <td className="px-4 py-2.5 text-gray-800">Liverpool, Chelsea</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-gray-900">Jarell Quansah</td>
                <td className="px-4 py-2.5 text-gray-700">Bayer Leverkusen</td>
                <td className="px-4 py-2.5 text-gray-700">Centre-Back</td>
                <td className="px-4 py-2.5 text-gray-800">Chelsea, Manchester United</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-gray-900">Will Lankshear</td>
                <td className="px-4 py-2.5 text-gray-700">Middlesbrough</td>
                <td className="px-4 py-2.5 text-gray-700">Striker</td>
                <td className="px-4 py-2.5 text-gray-800">Newcastle United, Everton, Tottenham (matching clause)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Around the Rest of the League</h2>
        <ul>
          <li>
            <strong>Aston Villa:</strong> Unai Emery&apos;s side must offload players before reinvesting, with Tammy Abraham, Chelsea loanee Alejandro Garnacho, and Lamine Bogarde among the potential departures.
          </li>
          <li>
            <strong>Newcastle United:</strong> Under Matthias Jaissle, the Magpies are exploring attacking additions—including Ivan Toney, Will Lankshear, and Bilal El Khannouss—following last summer&apos;s major squad turnover.
          </li>
          <li>
            <strong>Everton:</strong> David Moyes is actively hunting a striker to compete with Thierno Barry (Roberto Fernández and Joshua Zirkzee are linked) alongside a versatile full-back.
          </li>
        </ul>

        <div className="my-8 rounded-xl border border-purple-200 bg-purple-50/50 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-purple-900 mb-3">
            Premier League January 2027 Transfer Window Quick Intel Grid
          </h3>
          <pre className="font-mono text-xs sm:text-sm text-gray-800 overflow-x-auto whitespace-pre leading-relaxed">
{`Premier League January 2027 Transfer Window Quick Intel Grid
├── Opens: Thursday, January 1, 2027
├── Deadline: Monday, February 1, 2027 at 5:00 PM CST (23:00 GMT) + 2-hour deal sheet grace
├── Financial Rules: Squad Cost Ratio (85% base threshold) & SSR resilience tests
├── Biggest Wildcard: Manchester City's financial appeal verdict due within 30 days
├── Headline Targets: Antonio Nusa (Arsenal), Lewis Hall & Ivan Toney (Man Utd), Lamine Camara (Liverpool)
└── Domestic Loan Cap: Maximum of 2 registered players on loan from other English clubs at once`}
          </pre>
        </div>

        <p>
          The video below breaks down the biggest transfer rumors and club needs heading into the January 2027 Premier League window.
        </p>

        <div className="my-6 aspect-video w-full overflow-hidden rounded-xl border border-gray-200 bg-black shadow-sm">
          <iframe
            className="h-full w-full"
            src="https://www.youtube.com/embed/T1KY6QnsoLg"
            title="Latest Confirmed Transfer News Ahead of January Transfer Window 2027"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <h2>Verifiable Sources &amp; Further Reading</h2>
        <ul>
          <li>
            Premier League:{' '}
            <a href="https://www.premierleague.com/en/news/4508636/january-2027-transfer-window-all-you-need-to-know" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              January 2027 Transfer Window: All You Need to Know
            </a>
          </li>
          <li>
            Sky Sports:{' '}
            <a href="https://www.skysports.com/football/news/13626605/premier-league-transfer-news-what-every-club-plans-to-do-in-the-2027-january-window" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Premier League Transfer News: What Every Club Plans to Do in the 2027 January Window
            </a>
          </li>
          <li>
            Compound Research:{' '}
            <a href="https://compound.ie/sport/football/january-transfer-window-2027-spending-rules/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              January Transfer Window 2027: Premier League Spending Rules Explained
            </a>
          </li>
          <li>
            NUFC Blog:{' '}
            <a href="https://www.nufcblog.com/post/premier-league-january-transfer-targets-2027" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              January 2027 Transfer Targets: All 20 Premier League Clubs
            </a>
          </li>
        </ul>
      </NewsArticle>
    </>
  );
}

import type { Metadata } from 'next';
import { NewsArticle } from '@/components/articles/NewsArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/ufc/one-championship-january-2027-schedule-one-fight-night-51';
const ARTICLE_URL = `https://www.objectivewire.com${SLUG}`;
const OG_IMAGE = '/thumbnails/ufc-one-championship-january-2027-schedule-one-fight-night-51.jpg';

export const metadata: Metadata = {
  title: 'ONE Championship January 2027 Preview: ONE Fight Night 51 on Prime Video, Weekly ONE Friday Fights, and Four World Title Bouts',
  description:
    'ONE Championship kicks off 2027 with four World Title fights across Tokyo and Bangkok’s Lumpinee Stadium. Preview ONE Fight Night 51 on Prime Video (Ben Tynan vs. Marlon Godoy) and the weekly ONE Friday Fights cards.',
  keywords: [
    'ONE Championship January 2027 schedule ONE Fight Night 51',
    'ONE Fight Night 51 Prime Video card',
    'Ben Tynan vs Marlon Godoy',
    'Helena Crevar vs Kendall Reusing',
    'ONE Friday Fights 184 Suakim vs Nontachai',
    'ONE Friday Fights 185 Lumpinee',
    'ONE SAMURAI 7 Yuya Wakamatsu',
    'The Inner Circle 44 45',
  ],
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    title: 'ONE Championship January 2027 Preview: ONE Fight Night 51 on Prime Video, Weekly ONE Friday Fights, and Four World Title Bouts',
    description:
      'ONE Championship kicks off 2027 with four World Title fights across Tokyo and Bangkok’s Lumpinee Stadium. Preview ONE Fight Night 51 on Prime Video (Ben Tynan vs. Marlon Godoy) and the weekly ONE Friday Fights cards.',
    type: 'article',
    url: ARTICLE_URL,
    siteName: 'Objective Wire',
    authors: ['Jack Brennan'],
    publishedTime: '2027-01-02T15:00:00Z',
    modifiedTime: '2027-01-02T15:00:00Z',
    section: 'Combat Sports',
    tags: ['ONE Championship', 'ONE Fight Night 51', 'ONE Friday Fights', 'MMA', 'Muay Thai', 'Prime Video'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'ONE Championship January 2027 schedule preview featuring ONE Fight Night 51 and ONE Friday Fights',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Four World Titles in One Month: Complete Guide to ONE Championship’s Stacked January 2027 Lumpinee & Tokyo Schedule',
    description:
      'From ONE SAMURAI 7 in Tokyo (Jan. 16) to ONE Fight Night 51 on Prime Video (Jan. 29), here is ONE Championship’s full January 2027 schedule.',
    images: [OG_IMAGE],
  },
};

export default function OneChampionshipJanuary2027PreviewPage() {
  return (
    <>
      <NewsArticleSchema
        title="ONE Championship January 2027 Preview: ONE Fight Night 51 on Prime Video, Weekly ONE Friday Fights, and Four World Title Bouts"
        description="ONE Championship kicks off 2027 with four World Title fights across Tokyo and Bangkok’s Lumpinee Stadium. Preview ONE Fight Night 51 on Prime Video (Ben Tynan vs. Marlon Godoy) and the weekly ONE Friday Fights cards."
        author="Jack Brennan"
        authorUrl="https://www.objectivewire.org/authors/jack-brennan"
        publishedTime="2027-01-02T15:00:00Z"
        modifiedTime="2027-01-02T15:00:00Z"
        articleUrl={ARTICLE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Combat Sports"
        keywords={[
          'ONE Championship January 2027 schedule ONE Fight Night 51',
          'ONE Fight Night 51 Prime Video card',
          'Ben Tynan vs Marlon Godoy',
          'Helena Crevar vs Kendall Reusing',
          'ONE SAMURAI 7 Yuya Wakamatsu',
        ]}
      />

      <NewsArticle
        title="ONE Championship January 2027 Preview: ONE Fight Night 51 on Prime Video & Weekly ONE Friday Fights at Lumpinee"
        subtitle="ONE Championship opens 2027 with four World Title bouts across MMA, Muay Thai, and submission grappling—anchored by ONE SAMURAI 7 in Tokyo, weekly Lumpinee doubleheaders, and ONE Fight Night 51 on Prime Video on Jan. 29."
        category="Combat Sports"
        categoryColor="red"
        topicTag="sports"
        publishDate="January 2, 2027"
        readTime="5 min read"
        author={{
          name: 'Jack Brennan',
          role: 'Sports & Investigations Reporter, Objective Wire',
          authorSlug: 'jack-brennan',
        }}
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Combat Sports', item: '/ufc' },
          { name: 'ONE Championship January 2027 Preview', item: SLUG },
        ]}
        keyTakeaways={[
          'ONE Championship opens January 2027 with four World Title fights across MMA, Muay Thai, and submission grappling—featuring three rematches and one inaugural title bout.',
          'ONE Fight Night 51 streams live in U.S. primetime on Prime Video on Friday, Jan. 29 at 6:00 p.m. PT / 8:00 p.m. CT / 9:00 p.m. ET, headlined by Ben Tynan (6–1) vs. Marlon Godoy (3–0) and Helena Crevar vs. Kendall Reusing.',
          'Bangkok’s Lumpinee Stadium hosts two Friday doubleheaders pairing The Inner Circle 44 & 45 World Title cards (live.onefc.com) with ONE Friday Fights 184 (Jan. 22) and 185 (Jan. 29).',
          'The 2027 curtain-raiser is ONE SAMURAI 7 in Tokyo on Saturday, Jan. 16, headlined by Avazbek Kholmirzaev vs. Yuya Wakamatsu for World Title gold.',
        ]}
        keyTakeawaysColor="red"
        faqItems={[
          {
            question: 'When is ONE Fight Night 51 on Prime Video?',
            answer:
              'ONE Fight Night 51 streams live from Lumpinee Stadium on Friday, January 29, 2027 at 6:00 p.m. PT / 8:00 p.m. CT / 9:00 p.m. ET on Amazon Prime Video.',
          },
          {
            question: 'Who is fighting in the ONE Fight Night 51 main and co-main events?',
            answer:
              'Heavyweights Ben Tynan (6–1) and Marlon Godoy (3–0) headline the main event, while Helena Crevar and Kendall Reusing clash for the Submission Grappling World Title in the co-main event.',
          },
          {
            question: 'What is ONE Championship’s first event of 2027?',
            answer:
              'ONE SAMURAI 7 kicks off ONE Championship’s 2027 calendar on Saturday, January 16, 2027 at EBARA WAVE Arena Ota in Tokyo, headlined by Avazbek Kholmirzaev vs. Yuya Wakamatsu.',
          },
        ]}
        tags={['ONE Championship', 'ONE Fight Night 51', 'ONE Friday Fights', 'MMA', 'Muay Thai', 'Prime Video']}
        slug="one-championship-january-2027-schedule-one-fight-night-51"
        url={ARTICLE_URL}
        thumbnail={{
          src: OG_IMAGE,
          alt: 'ONE Championship January 2027 schedule preview featuring ONE Fight Night 51 and ONE Friday Fights',
        }}
        sidebarMedia={[
          {
            type: 'youtube',
            title: 'ONE SAMURAI 1: Rodtang vs. Takeru II | Full Fights Replay',
            url: 'https://www.youtube.com/watch?v=edujQThMBoY',
            source: 'ONE Championship',
          },
          {
            type: 'link',
            title: 'ONE Championship: Four World Titles, One Explosive Month (January 2027 Lineup)',
            url: 'https://www.onefc.com/features/four-world-titles-one-explosive-month-your-guide-to-ones-january-2027-lineup/',
            source: 'ONE Championship',
          },
          {
            type: 'link',
            title: 'ONE Championship: ONE Fight Night 51 Official Event Page',
            url: 'https://www.onefc.com/events/onefightnight51/',
            source: 'ONE Championship',
          },
          {
            type: 'link',
            title: 'UFCalendar: ONE Fight Night 51 Start Time & Full Fight Card',
            url: 'https://www.ufcalendar.com/events/one-fight-night-51-2027-01-09',
            source: 'UFCalendar',
          },
        ]}
      >
        <p className="lead font-medium text-lg text-gray-800">
          ONE Championship is wasting no time setting the pace for 2027. Rather than easing into the new year, the promotion is opening January with <strong>four World Title fights</strong> spanning MMA, Muay Thai, and submission grappling—featuring three heated rematches and one inaugural championship showdown.
        </p>

        <p>
          Anchored by weekly doubleheaders at Bangkok&apos;s iconic Lumpinee Stadium and capped off by ONE&apos;s first U.S. primetime Prime Video card of the year on January 29, here is the complete breakdown of ONE Championship&apos;s January 2027 lineup.
        </p>

        <h2>ONE Fight Night 51 Preview: U.S. Primetime on Prime Video (Jan. 29)</h2>
        <p>
          ONE Championship&apos;s flagship North American broadcast returns on <strong>Friday, January 29, 2027</strong> (Saturday morning, Jan. 30 local time in Bangkok), streaming live from Lumpinee Stadium at <strong>6:00 p.m. PT / 8:00 p.m. CT / 9:00 p.m. ET on Prime Video</strong>.
        </p>
        <p>
          The seven-bout multi-discipline card blends heavyweight MMA fireworks, championship grappling, and high-level striking:
        </p>
        <ul>
          <li>
            <strong>Main Event — Heavyweight MMA:</strong> <strong>Ben Tynan (6–1) vs. Marlon Godoy (3–0)</strong>. Two dangerous heavyweights collide in a three-round headliner with major divisional implications.
          </li>
          <li>
            <strong>Co-Main Event — Submission Grappling World Title:</strong> <strong>Helena Crevar vs. Kendall Reusing</strong>. Championship gold is on the line in one of the most anticipated grappling matchups on the calendar.
          </li>
          <li>
            <strong>Lightweight Muay Thai:</strong> Charlie Guest vs. Gasham Mammadov.
          </li>
          <li>
            <strong>Welterweight MMA:</strong> Chase Mann (7–1) vs. Zhang Lipeng (35–13–2).
          </li>
          <li>
            <strong>Strawweight Kickboxing:</strong> Zhang Peimian vs. Shoma Okumura.
          </li>
          <li>
            <strong>Featherweight Kickboxing:</strong> Zhou Jiaqiang vs. Abolfazl Alipourandi.
          </li>
          <li>
            <strong>Strawweight MMA:</strong> Gilbert Nakatani (9–4) vs. Karen Ghazaryan.
          </li>
        </ul>

        <h2>Weekly Lumpinee Action: ONE Friday Fights &amp; The Inner Circle</h2>
        <p>
          Before ONE Fight Night 51 closes out the month, Lumpinee Stadium hosts two packed Friday doubleheaders pairing member-exclusive <em>The Inner Circle</em> title cards (streaming in Asia primetime on <code>live.onefc.com</code>) with the high-stakes <em>ONE Friday Fights</em> series, where six-figure main-roster contracts remain up for grabs:
        </p>
        <ul>
          <li>
            <strong>Friday, January 22 — The Inner Circle 44 &amp; ONE Friday Fights 184:</strong>
            <ul>
              <li><em>The Inner Circle 44</em> (3:30 a.m. PT / 5:30 a.m. CT) features a World Title headliner between <strong>Yod-IQ Or Pimolsri</strong> and <strong>Abdulla Dayakaev</strong>.</li>
              <li><em>ONE Friday Fights 184</em> (5:30 a.m. PT / 7:30 a.m. CT) is headlined by a blockbuster Muay Thai clash between <strong>Suakim Pongsuphan PK</strong> and <strong>Nontachai Jitmuangnon</strong>.</li>
            </ul>
          </li>
          <li>
            <strong>Friday, January 29 — The Inner Circle 45 &amp; ONE Friday Fights 185:</strong>
            <ul>
              <li><em>The Inner Circle 45</em> (3:30 a.m. PT / 5:30 a.m. CT) puts another World Title on the line as <strong>Elbek Alyshov</strong> meets <strong>Carlo Bumina-ang</strong>.</li>
              <li><em>ONE Friday Fights 185</em> (5:30 a.m. PT / 7:30 a.m. CT) follows immediately after, setting the stage for that evening&apos;s ONE Fight Night 51 broadcast.</li>
            </ul>
          </li>
        </ul>

        <h2>The 2027 Curtain-Raiser: ONE SAMURAI 7 in Tokyo (Jan. 16)</h2>
        <p>
          ONE&apos;s first bell of the year actually rings in Japan. On <strong>Saturday, January 16, 2027</strong> (12:00 a.m. PT / 2:00 a.m. CT), <strong>ONE SAMURAI 7</strong> takes over EBARA WAVE Arena Ota in Tokyo, headlined by a World Title showdown between <strong>Avazbek Kholmirzaev</strong> and <strong>Yuya Wakamatsu</strong>.
        </p>

        <h2>January 2027 ONE Championship Master Schedule</h2>
        <div className="my-8 not-prose overflow-x-auto rounded-xl border border-red-200 shadow-sm">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-red-700 text-white">
                <th className="px-4 py-3 text-left font-bold">Event</th>
                <th className="px-4 py-3 text-left font-bold">Date</th>
                <th className="px-4 py-3 text-left font-bold">Start Time (PT / CT)</th>
                <th className="px-4 py-3 text-left font-bold">Location</th>
                <th className="px-4 py-3 text-left font-bold">Headliner</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-red-100 bg-white">
              <tr>
                <td className="px-4 py-2.5 font-semibold text-gray-900">ONE SAMURAI 7</td>
                <td className="px-4 py-2.5 text-gray-700">Sat, Jan. 16</td>
                <td className="px-4 py-2.5 text-gray-700">12:00 AM PT / 2:00 AM CT</td>
                <td className="px-4 py-2.5 text-gray-700">Tokyo, Japan</td>
                <td className="px-4 py-2.5 text-gray-800">Avazbek Kholmirzaev vs. Yuya Wakamatsu (Title)</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-gray-900">The Inner Circle 44</td>
                <td className="px-4 py-2.5 text-gray-700">Fri, Jan. 22</td>
                <td className="px-4 py-2.5 text-gray-700">3:30 AM PT / 5:30 AM CT</td>
                <td className="px-4 py-2.5 text-gray-700">Lumpinee, Bangkok</td>
                <td className="px-4 py-2.5 text-gray-800">Yod-IQ Or Pimolsri vs. Abdulla Dayakaev (Title)</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-gray-900">ONE Friday Fights 184</td>
                <td className="px-4 py-2.5 text-gray-700">Fri, Jan. 22</td>
                <td className="px-4 py-2.5 text-gray-700">5:30 AM PT / 7:30 AM CT</td>
                <td className="px-4 py-2.5 text-gray-700">Lumpinee, Bangkok</td>
                <td className="px-4 py-2.5 text-gray-800">Suakim Pongsuphan PK vs. Nontachai Jitmuangnon</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-gray-900">The Inner Circle 45</td>
                <td className="px-4 py-2.5 text-gray-700">Fri, Jan. 29</td>
                <td className="px-4 py-2.5 text-gray-700">3:30 AM PT / 5:30 AM CT</td>
                <td className="px-4 py-2.5 text-gray-700">Lumpinee, Bangkok</td>
                <td className="px-4 py-2.5 text-gray-800">Elbek Alyshov vs. Carlo Bumina-ang (Title)</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-gray-900">ONE Friday Fights 185</td>
                <td className="px-4 py-2.5 text-gray-700">Fri, Jan. 29</td>
                <td className="px-4 py-2.5 text-gray-700">5:30 AM PT / 7:30 AM CT</td>
                <td className="px-4 py-2.5 text-gray-700">Lumpinee, Bangkok</td>
                <td className="px-4 py-2.5 text-gray-800">Weekly Lumpinee Contract Showcase</td>
              </tr>
              <tr className="bg-red-50/50">
                <td className="px-4 py-2.5 font-semibold text-red-800">ONE Fight Night 51</td>
                <td className="px-4 py-2.5 text-gray-700">Fri, Jan. 29</td>
                <td className="px-4 py-2.5 text-gray-700">6:00 PM PT / 8:00 PM CT</td>
                <td className="px-4 py-2.5 text-gray-700">Lumpinee, Bangkok</td>
                <td className="px-4 py-2.5 font-semibold text-gray-900">Ben Tynan vs. Marlon Godoy (Prime Video)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="my-8 rounded-xl border border-red-200 bg-red-50/50 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-red-900 mb-3">
            ONE Championship January 2027 Quick Intel Grid
          </h3>
          <pre className="font-mono text-xs sm:text-sm text-gray-800 overflow-x-auto whitespace-pre leading-relaxed">
{`ONE Championship January 2027 Quick Intel Grid
├── Month Headline: 4 World Title fights across MMA, Muay Thai, and Submission Grappling
├── 2027 Opener: ONE SAMURAI 7 (Jan. 16, Tokyo) — Kholmirzaev vs. Wakamatsu (Title)
├── Weekly Lumpinee Cards: ONE Friday Fights 184 (Jan. 22) & 185 (Jan. 29) + Inner Circle 44 & 45
├── U.S. Primetime Card: ONE Fight Night 51 (Fri, Jan. 29 | 6:00 PM PT / 8:00 PM CT on Prime Video)
├── OFN 51 Main & Co-Main: Ben Tynan vs. Marlon Godoy (HW MMA) | Helena Crevar vs. Kendall Reusing (Title)
└── Where to Watch: Prime Video (U.S. Primetime) & live.onefc.com (The Inner Circle members)`}
          </pre>
        </div>

        <p>
          The video below showcases recent Lumpinee Stadium knockouts and highlights heading into ONE Championship&apos;s January 2027 slate.
        </p>

        <div className="my-6 aspect-video w-full overflow-hidden rounded-xl border border-gray-200 bg-black shadow-sm">
          <iframe
            className="h-full w-full"
            src="https://www.youtube.com/embed/edujQThMBoY"
            title="ONE SAMURAI 1: Rodtang vs. Takeru II | Full Fights Replay"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <h2>Verifiable Sources &amp; Further Reading</h2>
        <ul>
          <li>
            ONE Championship:{' '}
            <a href="https://www.onefc.com/features/four-world-titles-one-explosive-month-your-guide-to-ones-january-2027-lineup/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Four World Titles, One Explosive Month: Your Guide To ONE&apos;s January 2027 Lineup
            </a>
          </li>
          <li>
            ONE Championship:{' '}
            <a href="https://www.onefc.com/events/onefightnight51/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              ONE Fight Night 51 Official Event Page
            </a>
          </li>
          <li>
            UFCalendar:{' '}
            <a href="https://www.ufcalendar.com/events/one-fight-night-51-2027-01-09" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              ONE Fight Night 51 Start Time &amp; Full Fight Card
            </a>
          </li>
          <li>
            GoodFights:{' '}
            <a href="https://goodfights.app/orgs/one" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              ONE Championship 2027 Events Schedule &amp; Matchups
            </a>
          </li>
        </ul>
      </NewsArticle>
    </>
  );
}

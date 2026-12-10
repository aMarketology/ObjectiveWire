import type { Metadata } from 'next';
import { NewsArticle } from '@/components/articles/NewsArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/blog/daniel-perry-pardon-appeal-texas-court-criminal-appeals';
const PAGE_URL = `https://www.objectivewire.org${SLUG}`;
const OG_IMAGE = 'https://www.objectivewire.org/thumbnails/blog-daniel-perry-pardon-appeal-texas-court-criminal-appeals.jpg';
const PUBLISH_DATE_DISPLAY = 'December 10, 2026';

export const metadata: Metadata = {
  title: 'Daniel Perry’s Criminal Docket Closes After Pardon Battle and 2026 Acquittal',
  description:
    'With the Texas Court of Criminal Appeals leaving Gov. Greg Abbott’s full pardon intact and a Travis County jury acquitting Daniel Perry on a misdemeanor deadly conduct count in October 2026, state criminal proceedings have concluded.',
  keywords: [
    'Daniel Perry pardon appeal Texas Court of Criminal Appeals',
    'Daniel Perry October 2026 acquittal deadly conduct',
    'Greg Abbott Daniel Perry pardon',
    'Jose Garza Daniel Perry mandamus',
    'Travis County District Court Daniel Perry docket',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Daniel Perry’s Criminal Docket Closes After Pardon Battle and 2026 Acquittal',
    description:
      'With the Texas Court of Criminal Appeals leaving Gov. Greg Abbott’s full pardon intact and a Travis County jury acquitting Daniel Perry on a misdemeanor deadly conduct count in October 2026, state criminal proceedings have concluded.',
    type: 'article',
    url: PAGE_URL,
    siteName: 'Objective Wire',
    authors: ['Carson Scott'],
    publishedTime: '2026-12-10T08:00:00Z',
    modifiedTime: '2026-12-10T08:00:00Z',
    section: 'Investigations',
    tags: ['Daniel Perry', 'Texas Court of Criminal Appeals', 'Travis County', 'Executive Pardon', 'Legal'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Daniel Perry Texas Court of Criminal Appeals pardon battle and 2026 Travis County acquittal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Daniel Perry’s Criminal Docket Closes After Pardon Battle and 2026 Acquittal',
    description:
      'State criminal proceedings against Daniel Perry have concluded following the CCA mandamus denial and October 2026 deadly conduct acquittal.',
    images: [OG_IMAGE],
  },
};

export default function DanielPerryPardonDocketPage() {
  return (
    <>
      <NewsArticleSchema
        title="Daniel Perry’s Criminal Docket Closes After Pardon Battle and 2026 Acquittal"
        description="With the Texas Court of Criminal Appeals leaving Gov. Greg Abbott’s full pardon intact and a Travis County jury acquitting Daniel Perry on a misdemeanor deadly conduct count in October 2026, state criminal proceedings have concluded."
        author="Carson Scott"
        authorUrl="https://www.objectivewire.org/authors/carson-scott"
        publishedTime="2026-12-10T08:00:00Z"
        modifiedTime="2026-12-10T08:00:00Z"
        articleUrl={PAGE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Investigations"
        keywords={[
          'Daniel Perry pardon appeal Texas Court of Criminal Appeals',
          'Daniel Perry October 2026 acquittal deadly conduct',
          'Greg Abbott Daniel Perry pardon',
        ]}
      />

      <NewsArticle
        title="Daniel Perry’s Criminal Docket Closes After Pardon Battle and 2026 Acquittal"
        subtitle="Following the Texas Court of Criminal Appeals’ refusal to void Gov. Greg Abbott’s 2024 executive pardon and a Travis County jury’s October 2026 acquittal on a remaining misdemeanor deadly conduct charge, Daniel Perry’s state criminal docket has closed."
        category="Investigations"
        categoryColor="red"
        topicTag="investigations"
        publishDate={PUBLISH_DATE_DISPLAY}
        readTime="4 min read"
        author={{
          name: 'Carson Scott',
          role: 'Chief Investigative Writer, Objective Wire',
          authorSlug: 'carson-scott',
        }}
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Legal & Investigations', item: '/blog' },
          { name: 'Daniel Perry Criminal Docket', item: SLUG },
        ]}
        keyTakeaways={[
          'A Travis County jury convicted former Army Sgt. Daniel Perry of murder in April 2023 for the fatal 2020 shooting of protester Garrett Foster and sentenced him to 25 years.',
          'Gov. Greg Abbott granted Perry a full pardon on May 16, 2024, following an expedited recommendation from the Texas Board of Pardons and Paroles.',
          'In June 2024, the Texas Court of Criminal Appeals denied Travis County DA José Garza’s petition to void the pardon without written explanation.',
          'After a March 2026 mistrial over juror media exposure, a Travis County jury acquitted Perry in October 2026 on a remaining misdemeanor deadly conduct count, concluding state criminal proceedings.',
        ]}
        keyTakeawaysColor="red"
        faqItems={[
          {
            question: 'What happened to the Travis County DA’s challenge to Daniel Perry’s pardon?',
            answer:
              'Travis County District Attorney José Garza petitioned the Texas Court of Criminal Appeals to void Gov. Greg Abbott’s May 2024 pardon on separation-of-powers and due-process grounds. In June 2024, the Court of Criminal Appeals declined to reconsider or overturn the pardon without written explanation.',
          },
          {
            question: 'What was the outcome of Daniel Perry’s 2026 misdemeanor trial?',
            answer:
              'After a March 2026 mistrial triggered by juror media exposure, Perry stood trial again in October 2026 on a remaining misdemeanor deadly conduct charge and was acquitted by a Travis County jury.',
          },
        ]}
        tags={['Daniel Perry', 'Texas Court of Criminal Appeals', 'Travis County', 'Executive Pardon', 'Legal']}
        slug="daniel-perry-pardon-appeal-texas-court-criminal-appeals"
        url={PAGE_URL}
        thumbnail={{
          src: OG_IMAGE,
          alt: 'Daniel Perry Texas Court of Criminal Appeals pardon battle and 2026 Travis County acquittal',
        }}
        sidebarMedia={[
          {
            type: 'link',
            title: 'Texas Court of Criminal Appeals declines to reconsider Gov. Abbott pardon of Daniel Perry',
            url: 'https://www.fox7austin.com/news/texas-court-denies-reconsider-governor-greg-abbott-pardon-daniel-perry',
            source: 'FOX 7 Austin / AP',
          },
          {
            type: 'link',
            title: 'Travis County DA José Garza challenges Daniel Perry pardon before CCA',
            url: 'https://www.texastribune.org/2024/06/04/daniel-perry-jose-garza-pardon-greg-abbott/',
            source: 'The Texas Tribune',
          },
        ]}
      >
        <p className="lead font-medium text-lg text-neutral-800 dark:text-neutral-200">
          <strong>AUSTIN, Texas</strong> — Former Army Sgt. <strong>Daniel Perry</strong>&apos;s years-long state criminal docket has formally closed following an October 2026 acquittal on a remaining misdemeanor deadly conduct charge—nearly two and a half years after the <strong>Texas Court of Criminal Appeals</strong> left Gov. Greg Abbott&apos;s full pardon of his murder conviction intact.
        </p>

        <div className="my-8 rounded-xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <h3 className="text-sm font-bold uppercase tracking-wider text-red-600 dark:text-red-400 mb-4">
            Travis County &amp; CCA Docket Timeline
          </h3>
          <pre className="font-mono text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 overflow-x-auto whitespace-pre p-2 leading-relaxed">
{`DANIEL PERRY STATE CRIMINAL TIMELINE
├── April 2023       │ Travis County jury convicts Perry of murder (25-year sentence)
├── May 16, 2024     │ Gov. Greg Abbott grants full pardon via Board of Pardons & Paroles
├── June 2024        │ Texas Court of Criminal Appeals denies DA Garza's mandamus petition
├── March 2026       │ Mistrial declared in deadly conduct trial (juror media exposure)
└── October 2026     │ Travis County jury acquits Perry on misdemeanor deadly conduct count`}
          </pre>
        </div>

        <h2>From Murder Conviction to Executive Pardon</h2>
        <p>
          A Travis County jury convicted former Army Sgt. Daniel Perry of murder in April 2023 for the fatal 2020 shooting of protester Garrett Foster in downtown Austin and sentenced him to 25 years in prison.
        </p>
        <p>
          On May 16, 2024, Gov. Greg Abbott granted Perry a full pardon following an expedited recommendation from the Texas Board of Pardons and Paroles, restoring Perry&apos;s rights and vacating the murder sentence.
        </p>

        <h2>Texas Court of Criminal Appeals Mandamus Denial</h2>
        <p>
          Travis County District Attorney José Garza petitioned the Texas Court of Criminal Appeals to void the pardon on separation-of-powers and due-process grounds, arguing the Board of Pardons and Paroles process bypassed constitutional safeguards.
        </p>
        <p>
          In June 2024, the appeals court refused to reconsider or overturn the pardon without written explanation, leaving executive clemency intact.
        </p>

        <h2>The 2026 Misdemeanor Deadly Conduct Acquittal</h2>
        <p>
          Following a March 2026 mistrial triggered by juror media exposure, Perry stood trial in October 2026 on a remaining misdemeanor deadly conduct charge tied to the 2020 incident. A Travis County jury acquitted Perry on the deadly conduct count, concluding state criminal proceedings stemming from the shooting.
        </p>

        <h2>Conclusion</h2>
        <p>
          With the Texas Court of Criminal Appeals leaving Gov. Abbott&apos;s pardon undisturbed and a Travis County jury acquitting Perry in October 2026, Perry&apos;s state criminal exposure is resolved, shifting any remaining accountability to civil court.
        </p>

        <h2>Sources &amp; Primary Filings</h2>
        <ul>
          <li>
            <a href="https://www.fox7austin.com/news/texas-court-denies-reconsider-governor-greg-abbott-pardon-daniel-perry" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Texas Court of Criminal Appeals Denial Coverage — FOX 7 Austin / AP
            </a>
          </li>
          <li>
            <a href="https://www.texastribune.org/2024/06/04/daniel-perry-jose-garza-pardon-greg-abbott/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Travis County DA Pardon Challenge — The Texas Tribune
            </a>
          </li>
          <li>Travis County District Court Docket (2026 Misdemeanor Deadly Conduct Trial)</li>
        </ul>
      </NewsArticle>
    </>
  );
}

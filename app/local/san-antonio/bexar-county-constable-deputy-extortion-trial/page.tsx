import type { Metadata } from 'next';
import { NewsArticle } from '@/components/articles/NewsArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/local/san-antonio/bexar-county-constable-deputy-extortion-trial';
const PAGE_URL = `https://www.objectivewire.org${SLUG}`;
const OG_IMAGE = 'https://www.objectivewire.org/thumbnails/local-san-antonio-bexar-county-constable-deputy-extortion-trial.jpg';
const PUBLISH_DATE_DISPLAY = 'December 10, 2026';

export const metadata: Metadata = {
  title: 'Federal Bribery Pleas and Constable Lawsuits Roil Bexar County Law Enforcement',
  description:
    'Guilty pleas from San Antonio towing operators in a federal Bexar County Sheriff bribery scheme and two September 2026 federal lawsuits by former Precinct 2 Constable Michelle Barrientes Vela keep Bexar County law enforcement under federal scrutiny.',
  keywords: [
    'Bexar County towing bribery guilty plea FBI IRS',
    'Muhammad Choudary Anwar Tahir Bexar County Sheriff',
    'Michelle Barrientes Vela federal lawsuit September 2026',
    'Bexar County Precinct 2 Constable litigation',
    'Western District of Texas San Antonio Division',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Federal Bribery Pleas and Constable Lawsuits Roil Bexar County Law Enforcement',
    description:
      'Guilty pleas from San Antonio towing operators in a federal Bexar County Sheriff bribery scheme and two September 2026 federal lawsuits by former Precinct 2 Constable Michelle Barrientes Vela keep Bexar County law enforcement under federal scrutiny.',
    type: 'article',
    url: PAGE_URL,
    siteName: 'Objective Wire',
    authors: ['Carson Scott'],
    publishedTime: '2026-12-10T10:00:00Z',
    modifiedTime: '2026-12-10T10:00:00Z',
    section: 'San Antonio',
    tags: ['Bexar County', 'San Antonio', 'Public Corruption', 'FBI', 'WDTX'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Bexar County towing bribery guilty pleas and Precinct 2 Constable federal litigation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Federal Bribery Pleas and Constable Lawsuits Roil Bexar County Law Enforcement',
    description:
      'Pending federal sentencing in the Bexar County towing bribery conspiracy and new Precinct 2 civil rights lawsuits highlight oversight gaps.',
    images: [OG_IMAGE],
  },
};

export default function BexarCountyCorruptionAndLitigationPage() {
  return (
    <>
      <NewsArticleSchema
        title="Federal Bribery Pleas and Constable Lawsuits Roil Bexar County Law Enforcement"
        description="Guilty pleas from San Antonio towing operators in a federal Bexar County Sheriff bribery scheme and two September 2026 federal lawsuits by former Precinct 2 Constable Michelle Barrientes Vela keep Bexar County law enforcement under federal scrutiny."
        author="Carson Scott"
        authorUrl="https://www.objectivewire.org/authors/carson-scott"
        publishedTime="2026-12-10T10:00:00Z"
        modifiedTime="2026-12-10T10:00:00Z"
        articleUrl={PAGE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="San Antonio"
        keywords={[
          'Bexar County towing bribery guilty plea',
          'Michelle Barrientes Vela federal lawsuit 2026',
          'Bexar County law enforcement oversight',
        ]}
      />

      <NewsArticle
        title="Federal Bribery Pleas and Constable Lawsuits Roil Bexar County Law Enforcement"
        subtitle="Federal guilty pleas in a San Antonio towing-contract bribery conspiracy and two September 2026 federal lawsuits filed by former Precinct 2 Constable Michelle Barrientes Vela have placed Bexar County law enforcement oversight under sustained federal scrutiny."
        category="San Antonio"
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
          { name: 'San Antonio & Bexar County', item: '/local/greater-texas' },
          { name: 'Bexar County Bribery & Constable Litigation', item: SLUG },
        ]}
        keyTakeaways={[
          'San Antonio towing company operators Muhammad Choudary and Anwar Tahir pleaded guilty in federal court in 2026 to conspiring to bribe the Bexar County Sheriff for a county towing contract.',
          'Investigated by the FBI and IRS Criminal Investigation, both towing defendants face up to five years in federal prison at sentencing.',
          'Former Precinct 2 Constable Michelle Barrientes Vela, previously convicted of felony evidence tampering and official oppression tied to altered security cash logs, filed two federal lawsuits in September 2026 alleging malicious prosecution.',
          'Together, the cases expose recurring oversight vulnerabilities in county contract steering and off-duty cash enforcement.',
        ]}
        keyTakeawaysColor="red"
        faqItems={[
          {
            question: 'Who pleaded guilty in the Bexar County towing-contract bribery case?',
            answer:
              'San Antonio towing company operators Muhammad Choudary and Anwar Tahir pleaded guilty in federal court in 2026 to conspiring to bribe the Bexar County Sheriff for a county towing contract, following an FBI and IRS Criminal Investigation probe.',
          },
          {
            question: 'What did former Precinct 2 Constable Michelle Barrientes Vela file in September 2026?',
            answer:
              'In September 2026, Barrientes Vela filed two federal lawsuits against Bexar County, a Texas Ranger, and a sheriff’s deputy alleging malicious prosecution stemming from her earlier felony conviction.',
          },
        ]}
        tags={['Bexar County', 'San Antonio', 'Public Corruption', 'FBI', 'WDTX']}
        slug="bexar-county-constable-deputy-extortion-trial"
        url={PAGE_URL}
        thumbnail={{
          src: OG_IMAGE,
          alt: 'Bexar County towing bribery guilty pleas and Precinct 2 Constable federal litigation',
        }}
      >
        <p className="lead font-medium text-lg text-neutral-800 dark:text-neutral-200">
          <strong>SAN ANTONIO, Texas</strong> — Two parallel federal proceedings—guilty pleas in a county towing-contract bribery conspiracy and a pair of civil rights lawsuits filed by former Precinct 2 Constable Michelle Barrientes Vela—are keeping <strong>Bexar County law enforcement</strong> under sustained federal scrutiny.
        </p>

        <div className="my-8 rounded-xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <h3 className="text-sm font-bold uppercase tracking-wider text-red-600 dark:text-red-400 mb-4">
            Bexar County Federal Docket Summary
          </h3>
          <pre className="font-mono text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 overflow-x-auto whitespace-pre p-2 leading-relaxed">
{`BEXAR COUNTY PUBLIC CORRUPTION & LITIGATION PROFILE
├── Towing Bribery Pleas    │ Muhammad Choudary & Anwar Tahir (2026 federal guilty pleas)
├── Investigative Agencies  │ FBI & IRS Criminal Investigation (up to 5 yrs federal prison)
├── Precinct 2 Background   │ Michelle Barrientes Vela felony tampering & oppression conviction
├── September 2026 Filings  │ Two federal malicious-prosecution lawsuits (Bexar County, Ranger, deputy)
└── Federal Venue           │ U.S. District Court, Western District of Texas (San Antonio Division)`}
          </pre>
        </div>

        <h2>Federal Towing-Contract Bribery Guilty Pleas</h2>
        <p>
          San Antonio towing company operators <strong>Muhammad Choudary</strong> and <strong>Anwar Tahir</strong> pleaded guilty in federal court in 2026 to conspiring to bribe the Bexar County Sheriff for a lucrative county towing contract. Investigated by the FBI and IRS Criminal Investigation, both defendants face up to five years in federal prison at sentencing.
        </p>

        <h2>Precinct 2 Constable Conviction and Counter-Lawsuits</h2>
        <p>
          Former Precinct 2 Constable <strong>Michelle Barrientes Vela</strong> was previously convicted of felony evidence tampering and official oppression tied to altered security cash logs. In September 2026, Barrientes Vela filed two federal lawsuits against Bexar County, a Texas Ranger, and a sheriff&apos;s deputy alleging malicious prosecution.
        </p>

        <h2>Oversight Failures in County Policing</h2>
        <p>
          Together, the towing bribery scheme and the Precinct 2 litigation highlight recurring vulnerabilities in contract steering and off-duty cash enforcement. Federal prosecutors and civil courts remain the primary venue checking local law enforcement misconduct in Bexar County.
        </p>

        <h2>Conclusion</h2>
        <p>
          Between pending federal sentencing in the towing bribery conspiracy and active civil rights litigation from the Precinct 2 fallout, Bexar County faces sustained federal scrutiny over law enforcement accountability.
        </p>

        <h2>Sources &amp; Federal Dockets</h2>
        <ul>
          <li>
            <a href="https://www.irs.gov/compliance/criminal-investigation/towing-company-owner-pleads-guilty-to-conspiring-to-bribe-bexar-county-sheriff" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              IRS Criminal Investigation — Towing Company Owner Guilty Plea Release
            </a>
          </li>
          <li>
            <a href="https://www.ksat.com/news/local/2026/05/29/fbi-doj-announce-guilty-plea-in-public-corruption-bribery-investigation/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              KSAT 12 — FBI and DOJ Announce Guilty Pleas in Bexar County Bribery Case
            </a>
          </li>
          <li>U.S. District Court for the Western District of Texas (San Antonio Division) Civil &amp; Criminal Dockets</li>
        </ul>
      </NewsArticle>
    </>
  );
}

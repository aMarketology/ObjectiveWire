import type { Metadata } from 'next';
import { NewsArticle } from '@/components/articles/NewsArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/local/greater-texas/operation-lone-star-private-security-fraud-probe';
const PAGE_URL = `https://www.objectivewire.org${SLUG}`;
const OG_IMAGE = 'https://www.objectivewire.org/thumbnails/local-greater-texas-operation-lone-star-private-security-fraud-probe.jpg';
const PUBLISH_DATE_DISPLAY = 'December 10, 2026';

export const metadata: Metadata = {
  title: 'Texas Lawmakers and Federal Auditors Scrutinize Operation Lone Star Contracting',
  description:
    'Ahead of the 90th Texas Legislature in 2027, House Bill 257 and parallel Western District of Texas enforcement put Operation Lone Star emergency contracts, subcontracting, and payroll invoices under sharp audit scrutiny.',
  keywords: [
    'Operation Lone Star contracting audit HB 257',
    'Texas HB 257 90th Legislature Operation Lone Star',
    'Operation Lone Star private security fraud probe',
    'Texas Legislative Budget Board border spending',
    'Western District of Texas border payroll fraud',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Texas Lawmakers and Federal Auditors Scrutinize Operation Lone Star Contracting',
    description:
      'Ahead of the 90th Texas Legislature in 2027, House Bill 257 and parallel Western District of Texas enforcement put Operation Lone Star emergency contracts, subcontracting, and payroll invoices under sharp audit scrutiny.',
    type: 'article',
    url: PAGE_URL,
    siteName: 'Objective Wire',
    authors: ['Carson Scott'],
    publishedTime: '2026-12-10T09:00:00Z',
    modifiedTime: '2026-12-10T09:00:00Z',
    section: 'Greater Texas',
    tags: ['Operation Lone Star', 'Texas Legislature', 'HB 257', 'Public Procurement', 'Border Security'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Operation Lone Star contracting audit and 90th Texas Legislature HB 257 oversight',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Texas Lawmakers and Federal Auditors Scrutinize Operation Lone Star Contracting',
    description:
      'HB 257 and federal border-zone fraud prosecutions heighten scrutiny on emergency no-bid Operation Lone Star contracts.',
    images: [OG_IMAGE],
  },
};

export default function OperationLoneStarContractingAuditPage() {
  return (
    <>
      <NewsArticleSchema
        title="Texas Lawmakers and Federal Auditors Scrutinize Operation Lone Star Contracting"
        description="Ahead of the 90th Texas Legislature in 2027, House Bill 257 and parallel Western District of Texas enforcement put Operation Lone Star emergency contracts, subcontracting, and payroll invoices under sharp audit scrutiny."
        author="Carson Scott"
        authorUrl="https://www.objectivewire.org/authors/carson-scott"
        publishedTime="2026-12-10T09:00:00Z"
        modifiedTime="2026-12-10T09:00:00Z"
        articleUrl={PAGE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Greater Texas"
        keywords={[
          'Operation Lone Star contracting audit HB 257',
          'Texas HB 257 90th Legislature',
          'Operation Lone Star private security fraud probe',
        ]}
      />

      <NewsArticle
        title="Texas Lawmakers and Federal Auditors Scrutinize Operation Lone Star Contracting"
        subtitle="As Texas seeks federal reimbursement for billions in border expenditures and lawmakers prepare for the 90th Legislature, House Bill 257 and Western District of Texas enforcement are placing Operation Lone Star emergency contracts under heightened audit scrutiny."
        category="Greater Texas"
        categoryColor="blue"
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
          { name: 'Greater Texas', item: '/local/greater-texas' },
          { name: 'Operation Lone Star Audit Push', item: SLUG },
        ]}
        keyTakeaways={[
          'Disaster declarations allowed Texas agencies to bypass standard competitive bidding for private security, migrant transport, and border infrastructure contracts.',
          'In November 2026, lawmakers filed House Bill 257 for the 90th Legislature to require independent external efficiency audits of Operation Lone Star.',
          'HB 257 directs the Legislative Budget Board and Texas Comptroller to examine border security contracts, grants, and resource allocation.',
          'Parallel federal prosecutions in the Western District of Texas continue to target border-zone payroll and timecard fraud.',
        ]}
        keyTakeawaysColor="blue"
        faqItems={[
          {
            question: 'What does Texas House Bill 257 (90th Legislature) propose for Operation Lone Star?',
            answer:
              'Filed in November 2026, HB 257 proposes mandatory independent external efficiency audits of Operation Lone Star, directing the Legislative Budget Board and state comptroller to examine border security contracts, grants, and resource allocation.',
          },
          {
            question: 'Why are Operation Lone Star contractor invoices facing heightened scrutiny?',
            answer:
              'Texas is seeking federal reimbursement for billions in border spending, requiring documented invoice verification, while parallel federal prosecutions in the Western District of Texas target border-zone payroll and timecard fraud.',
          },
        ]}
        tags={['Operation Lone Star', 'Texas Legislature', 'HB 257', 'Public Procurement', 'Border Security']}
        slug="operation-lone-star-private-security-fraud-probe"
        url={PAGE_URL}
        thumbnail={{
          src: OG_IMAGE,
          alt: 'Operation Lone Star contracting audit and 90th Texas Legislature HB 257 oversight',
        }}
      >
        <p className="lead font-medium text-lg text-neutral-800 dark:text-neutral-200">
          <strong>AUSTIN, Texas</strong> — Texas lawmakers and federal authorities are converging on the billing, subcontracting, and emergency procurement records behind <strong>Operation Lone Star</strong>, setting up a high-stakes oversight test as the 90th Texas Legislature prepares to convene in 2027.
        </p>

        <div className="my-8 rounded-xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <h3 className="text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-4">
            Operation Lone Star Oversight Profile
          </h3>
          <pre className="font-mono text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 overflow-x-auto whitespace-pre p-2 leading-relaxed">
{`OPERATION LONE STAR AUDIT & OVERSIGHT MATRIX
├── Procurement Authority │ Disaster declarations bypassing standard competitive bidding
├── Oversight Gaps        │ Layered subcontracting & rapid-deployment payroll verification
├── Legislative Action    │ 90(R) HB 257 (filed Nov 2026) — mandatory external efficiency audits
├── State Audit Agencies  │ Legislative Budget Board (LBB) & Texas Comptroller
└── Federal Enforcement   │ Western District of Texas (WDTX) payroll & timecard fraud cases`}
          </pre>
        </div>

        <h2>Emergency Spending and No-Bid Contracts</h2>
        <p>
          Disaster declarations allowed state agencies to bypass standard bidding rules for private security, migrant transport, and border infrastructure contracts. Layered subcontracting and rapid deployment created oversight gaps in billing verification and contractor payroll reporting.
        </p>

        <h2>2026 Legislative Push for Mandatory Audits</h2>
        <p>
          In November 2026, lawmakers filed <strong>House Bill 257</strong> for the 90th Legislature to require independent external efficiency audits of Operation Lone Star. The bill directs the Legislative Budget Board and state comptroller to examine border security contracts, grants, and resource allocation.
        </p>

        <h2>Federal Reimbursement and Border Fraud Enforcement</h2>
        <p>
          Texas&apos;s push to recover billions in border expenditures from federal authorities puts state contractor invoices under heightened audit scrutiny. Parallel federal prosecutions in the Western District of Texas continue to target border-zone payroll and timecard fraud.
        </p>

        <h2>Conclusion</h2>
        <p>
          As the 90th Texas Legislature convenes in 2027, contractor billing records and emergency procurement rules face their sharpest fiscal and legal test since Operation Lone Star began.
        </p>

        <h2>Sources &amp; Legislative Filings</h2>
        <ul>
          <li>
            <a href="https://capitol.texas.gov/tlodocs/90R/billtext/html/HB00257I.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Texas Legislature Online — 90(R) HB 257 Introduced Bill Text
            </a>
          </li>
          <li>
            <a href="https://legiscan.com/TX/bill/HB257/2027" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              LegiScan — TX HB 257 (2027–2028 Session Tracking)
            </a>
          </li>
          <li>Texas State Auditor&apos;s Office &amp; Legislative Budget Board Border Security Reports</li>
        </ul>
      </NewsArticle>
    </>
  );
}

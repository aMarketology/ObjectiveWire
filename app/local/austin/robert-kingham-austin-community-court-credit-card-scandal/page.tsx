import type { Metadata } from 'next';
import { NewsArticle } from '@/components/articles/NewsArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/local/austin/robert-kingham-austin-community-court-credit-card-scandal';
const PAGE_URL = `https://www.objectivewire.org${SLUG}`;
const OG_IMAGE = 'https://www.objectivewire.org/thumbnails/local-austin-robert-kingham-austin-community-court-credit-card-scandal.jpg';

export const metadata: Metadata = {
  title: 'Former Austin Court Administrator Robert Kingham Resigns Over $212K Credit Card Scandal—Will He Have to Pay It Back?',
  description:
    'Downtown Austin Community Court administrator Robert Kingham resigned after allegedly funneling over $212,000 in city credit card funds to a firm he registered. Here is what happened and whether he could be forced to pay it back.',
  keywords: [
    'Robert Kingham Austin Community Court credit card scandal',
    'Robert Kingham ATX Design Studio',
    'will Robert Kingham have to pay the money back',
    'Austin ProCard audit T.C. Broadnax',
    'Austin Police Department criminal investigation Kingham',
    'Downtown Austin Community Court forensic audit',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Former Austin Court Administrator Robert Kingham Resigns Over $212K Credit Card Scandal—Will He Have to Pay It Back?',
    description:
      'Downtown Austin Community Court administrator Robert Kingham resigned after allegedly funneling over $212,000 in city credit card funds to a firm he registered. Here is what happened and whether he could be forced to pay it back.',
    type: 'article',
    url: PAGE_URL,
    siteName: 'Objective Wire',
    authors: ['Carson Scott'],
    publishedTime: '2026-12-28T22:00:00Z',
    modifiedTime: '2026-12-28T22:00:00Z',
    section: 'Austin',
    tags: ['Austin', 'Robert Kingham', 'ProCard Audit', 'Municipal Accountability', 'APD', 'Texas'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Robert Kingham Downtown Austin Community Court $212K ProCard scandal and forensic audit',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Inside Austin’s $212,000 ProCard Scandal: What Happened, Citywide Crackdowns, and Whether Taxpayers Will Be Repaid',
    description:
      'A criminal investigation, a four-year forensic audit, and a citywide ProCard freeze follow Robert Kingham’s resignation over $212K in payments to ATX Design Studio.',
    images: [OG_IMAGE],
  },
};

export default function RobertKinghamAustinProCardScandalPage() {
  return (
    <>
      <NewsArticleSchema
        title="Former Austin Court Administrator Robert Kingham Resigns Over $212K Credit Card Scandal—Will He Have to Pay It Back?"
        description="Downtown Austin Community Court administrator Robert Kingham resigned after allegedly funneling over $212,000 in city credit card funds to a firm he registered. Here is what happened and whether he could be forced to pay it back."
        author="Carson Scott"
        authorUrl="https://www.objectivewire.org/authors/carson-scott"
        publishedTime="2026-12-28T22:00:00Z"
        modifiedTime="2026-12-28T22:00:00Z"
        articleUrl={PAGE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Austin"
        keywords={[
          'Robert Kingham Austin Community Court credit card scandal',
          'Robert Kingham ATX Design Studio',
          'Austin ProCard audit T.C. Broadnax',
          'Downtown Austin Community Court forensic audit',
        ]}
      />

      <NewsArticle
        title="Former Austin Court Administrator Resigns Over $212K Credit Card Scandal—Will He Have to Pay It Back?"
        subtitle="Downtown Austin Community Court administrator Robert Kingham resigned effective immediately on December 9, 2026 after records showed more than $212,000 in city ProCard payments routed to a design firm he registered—triggering an APD criminal probe and a four-year forensic audit."
        category="Austin"
        categoryColor="red"
        topicTag="investigations"
        publishDate="December 28, 2026"
        readTime="5 min read"
        author={{
          name: 'Carson Scott',
          role: 'Chief Investigative Writer, Objective Wire',
          authorSlug: 'carson-scott',
        }}
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Austin & Central Texas', item: '/local/austin' },
          { name: 'Robert Kingham ProCard Scandal', item: SLUG },
        ]}
        keyTakeaways={[
          'Downtown Austin Community Court administrator Robert Kingham resigned Dec. 9, 2026 with a two-word apology ("I’m sorry") after records linked over $212,000 across 83 ProCard payments to ATX Design Studio, LLC.',
          'Texas Secretary of State filings show Kingham registered ATX Design Studio, LLC in October 2023 and removed his name from the filing two days before resigning.',
          'City Manager T.C. Broadnax suspended most non-essential city credit cards, ordered a four-year forensic audit, and began publishing ProCard transactions publicly.',
          'Austin Police Department opened a criminal investigation; repayment could occur via court-ordered criminal restitution or a civil recovery lawsuit by the City of Austin.',
        ]}
        keyTakeawaysColor="red"
        faqItems={[
          {
            question: 'Will Robert Kingham have to pay the $212,000 back to the City of Austin?',
            answer:
              'Possibly—resigning does not shield a former official from financial recovery. The City of Austin could recover funds either through mandatory criminal restitution if APD’s probe leads to felony charges and a conviction/plea, or via a civil lawsuit under a lower burden of proof.',
          },
          {
            question: 'How were the ATX Design Studio ProCard payments discovered?',
            answer:
              'The payments were uncovered by nonprofit newsroom Austin Current, aided by citizens using public records requests and AI data analysis tools to review hundreds of thousands of city transaction lines.',
          },
        ]}
        tags={['Austin', 'Robert Kingham', 'ProCard Audit', 'Municipal Accountability', 'APD', 'Texas']}
        slug="robert-kingham-austin-community-court-credit-card-scandal"
        url={PAGE_URL}
        thumbnail={{
          src: OG_IMAGE,
          alt: 'Robert Kingham Downtown Austin Community Court $212K ProCard scandal and forensic audit',
        }}
        sidebarMedia={[
          {
            type: 'link',
            title: 'ExploreATX / Austin Current: Court Administrator Resigns Amid Credit Card Investigation',
            url: 'https://www.exploreatx.us/p/downtown-austin-community-court-administrator-resigns-credit-card-investigation',
            source: 'ExploreATX / Austin Current',
          },
          {
            type: 'link',
            title: "Inc.: Austin's $220,000 Credit-Card Scandal—and Its Surprising Link to AI",
            url: 'https://www.inc.com/kevin-haynes/austins-220000-credit-card-scandal-and-its-surprising-link-to-ai/91450888',
            source: 'Inc.',
          },
          {
            type: 'link',
            title: 'KVUE: City of Austin Cracking Down on Employee Credit Card Use',
            url: 'https://www.kvue.com/article/news/investigations/defenders/austin-cracking-down-city-employee-credit-card-use/269-36381597-969a-40b9-846d-33ea48411853',
            source: 'KVUE',
          },
          {
            type: 'link',
            title: 'Community Impact: Austin Pursues Broader Financial Reviews',
            url: 'https://communityimpact.com/central-austin/government/austin-pursues-broader-financial-reviews-after-spending-abuse-allegations/',
            source: 'Community Impact',
          },
        ]}
      >
        <p className="lead font-medium text-lg text-neutral-800 dark:text-neutral-200">
          <strong>AUSTIN, Texas</strong> — A stunning municipal spending scandal at Austin City Hall has triggered a criminal investigation, a sweeping citywide freeze on employee credit cards, and one pressing question from taxpayers: will the city ever get its money back?
        </p>

        <p>
          On <strong>December 9, 2026</strong>, <strong>Robert Kingham</strong>, the former court administrator for the <strong>Downtown Austin Community Court</strong>, resigned effective immediately after reporters confronted him over more than <strong>$212,000</strong> in city-issued purchasing card (ProCard) payments directed to a design business registered in his own name. His resignation letter offered no explanation—only a brief, two-word apology: <em>&ldquo;I&apos;m sorry.&rdquo;</em>
        </p>

        <div className="my-8 rounded-xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <h3 className="text-sm font-bold uppercase tracking-wider text-red-600 dark:text-red-400 mb-4">
            Robert Kingham / Austin ProCard Scandal Quick Intel Grid
          </h3>
          <pre className="font-mono text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 overflow-x-auto whitespace-pre p-2 leading-relaxed">
{`ROBERT KINGHAM / AUSTIN PROCARD SCANDAL QUICK INTEL GRID
├── Former Official   │ Robert Kingham (Former Administrator, Downtown Austin Community Court)
├── Resignation Date  │ December 9, 2026 (Resignation letter read: "I'm sorry")
├── Alleged Spending  │ ~$212,000 across 83 ProCard payments (62% of $341K+ total card spend)
├── Vendor Tied       │ ATX Design Studio, LLC (Registered Oct. 2023; name removed Dec. 7, 2026)
├── Active Probes     │ Austin Police Department (Criminal), City Auditor, & 4-Year Forensic Audit
└── Repayment Outlook │ Possible via court-ordered criminal restitution or a city civil lawsuit`}
          </pre>
        </div>

        <h2>What Happened: 83 Payments Just Under the Limit</h2>
        <p>
          The allegations first surfaced through reporting by the nonprofit newsroom <em>Austin Current</em>—aided by citizens using public records requests and AI data analysis tools to sift through hundreds of thousands of city transaction lines.
        </p>
        <p>
          According to city credit card records spanning January 1, 2025, through November 16, 2026, Kingham&apos;s city-issued card logged more than <strong>$341,000</strong> in total spending. Roughly <strong>62%</strong> of that—<strong>$212,000 across 83 separate payments</strong> ($90,850 in 2025 and $122,050 in 2026)—went directly to <strong>ATX Design Studio, LLC</strong>.
        </p>
        <ul>
          <li>
            <strong>The Charges:</strong> Transactions were largely billed for newsletters, conference presentations, and advisory board data packets—often clustering right below the city&apos;s former <strong>$3,000 single-purchase threshold</strong>, including seven payments totaling $17,350 in March alone.
          </li>
          <li>
            <strong>The Paper Trail:</strong> Texas Secretary of State filings showed Kingham registered ATX Design Studio, LLC in October 2023—the same year he became court administrator—with ownership or management also tied to others over time. Just two days before resigning, Kingham filed amended paperwork removing his name from the company&apos;s state registration. <em>(Note: A separate, unrelated Austin business operates under a similar name.)</em>
          </li>
        </ul>

        <h2>Investigations and Citywide Crackdown</h2>
        <p>
          The revelations landed directly on the heels of a November 2026 city audit that flagged weak oversight across roughly <strong>$44.6 million</strong> in FY2025 city credit card spending, noting that thousands of transactions bypassed first-level supervisory review. In response to the Kingham allegations, multiple probes and policy overhauls are now underway:
        </p>
        <ul>
          <li>
            <strong>Active Investigations:</strong> The <strong>Austin Police Department</strong> confirmed it has opened a criminal investigation, running parallel to internal reviews by City HR and the Office of the City Auditor. As of late December 2026, no criminal charges have been filed, and Kingham has not publicly commented beyond his resignation letter.
          </li>
          <li>
            <strong>City Hall Overhaul:</strong> City Manager <strong>T.C. Broadnax</strong> moved quickly to temporarily suspend most non-essential city credit cards, lower spending limits, transfer Community Court purchasing authority to Financial Services, order a four-year forensic audit of the court, and begin publishing ProCard transaction data publicly. Mayor <strong>Kirk Watson</strong> has also called for broader spending and accountability reviews across city departments.
          </li>
        </ul>

        <h2>Will Robert Kingham Have to Pay the Money Back?</h2>
        <p>
          Possibly—and potentially the entire amount—but only if investigators prove the spending was fraudulent, unauthorized, or illegal. Resigning from a city job does not shield a former public official from financial recovery. Whether Austin taxpayers see that $212,000+ returned depends on the outcome of the ongoing criminal and forensic audits, which open three main legal paths for repayment:
        </p>
        <ul>
          <li>
            <strong>Criminal Restitution (Most Common):</strong> If APD&apos;s investigation leads to felony charges—such as theft by a public servant or abuse of official capacity—and results in a conviction or plea deal, a Texas judge can order mandatory criminal restitution. Under Texas law, restitution requires the defendant to repay the exact financial loss proven to the victim (in this case, the City of Austin).
          </li>
          <li>
            <strong>Civil Lawsuit by the City:</strong> Even if prosecutors decline to file criminal charges (or if a criminal case falls short of the &ldquo;beyond a reasonable doubt&rdquo; standard), the City of Austin can file a civil lawsuit to recover misappropriated public funds, relying on a lower burden of proof.
          </li>
          <li>
            <strong>The &ldquo;Fair Value&rdquo; Question:</strong> A key focus of the four-year forensic audit will be determining what work ATX Design Studio actually delivered and what it was genuinely worth. If auditors find the firm billed for phantom work, duplicate services, or grossly inflated invoices, the city has a much stronger claim to demand full repayment. Conversely, if legitimate deliverables were produced—even if the undisclosed self-dealing violated city ethics and procurement rules—the legal fight over exact dollar amounts becomes more complex.
          </li>
        </ul>
        <p>
          For now, until the Office of the City Auditor and Austin Police complete their reviews, no repayment order is in place.
        </p>

        <h2>Verifiable Sources &amp; Further Reading</h2>
        <ul>
          <li>
            ExploreATX / Austin Current Summary:{' '}
            <a href="https://www.exploreatx.us/p/downtown-austin-community-court-administrator-resigns-credit-card-investigation" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Austin Court Administrator Resigns Amid City Credit Card Investigation
            </a>
          </li>
          <li>
            Inc.:{' '}
            <a href="https://www.inc.com/kevin-haynes/austins-220000-credit-card-scandal-and-its-surprising-link-to-ai/91450888" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Austin&apos;s $220,000 Credit-Card Scandal—and Its Surprising Link to AI
            </a>
          </li>
          <li>
            KVUE:{' '}
            <a href="https://www.kvue.com/article/news/investigations/defenders/austin-cracking-down-city-employee-credit-card-use/269-36381597-969a-40b9-846d-33ea48411853" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              City of Austin Cracking Down on Employee Credit Card Use
            </a>
          </li>
          <li>
            Community Impact:{' '}
            <a href="https://communityimpact.com/central-austin/government/austin-pursues-broader-financial-reviews-after-spending-abuse-allegations/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Austin Pursues Broader Financial Reviews After Spending Abuse Allegations
            </a>
          </li>
        </ul>
      </NewsArticle>
    </>
  );
}

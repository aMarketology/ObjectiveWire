import type { Metadata } from 'next';
import { NewsArticle } from '@/components/articles/NewsArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/local/us-news/pennsylvania-lw-automotive-ferrari-theft-wesbanco-fraud';
const PAGE_URL = `https://www.objectivewire.org${SLUG}`;
const OG_IMAGE = 'https://www.objectivewire.org/thumbnails/local-us-news-pennsylvania-lw-automotive-ferrari-theft-wesbanco-fraud.jpg';
const PUBLISH_DATE_DISPLAY = 'December 10, 2026';

export const metadata: Metadata = {
  title: 'Pennsylvania Exotic Car Dealer Charged with Felony Ferrari Theft After Bank Reports 60 Vehicles Missing',
  description:
    'Allegheny County deputies shut down LW Automotive in McCandless Township over a $7.5M WesBanco floor-plan dispute involving 60 missing exotic vehicles, as owner Lorne W. Farone faces felony charges for allegedly double-selling a $260,000 Ferrari.',
  keywords: [
    'LW Automotive Lorne Farone felony charges',
    'MJ-05236-CR-0000073-2026 Ferrari theft',
    'WesBanco $7.5M floor-plan 60 missing vehicles',
    'McCandless Township exotic car dealer shutdown',
    'Cranberry Township police Lorne W Farone',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Pennsylvania Exotic Car Dealer Charged with Felony Ferrari Theft After Bank Reports 60 Vehicles Missing',
    description:
      'Allegheny County deputies shut down LW Automotive in McCandless Township over a $7.5M WesBanco floor-plan dispute involving 60 missing exotic vehicles, as owner Lorne W. Farone faces felony charges for allegedly double-selling a $260,000 Ferrari.',
    type: 'article',
    url: PAGE_URL,
    siteName: 'Objective Wire',
    authors: ['Carson Scott'],
    publishedTime: '2026-12-10T12:00:00Z',
    modifiedTime: '2026-12-10T12:00:00Z',
    section: 'Investigations',
    tags: ['LW Automotive', 'Lorne Farone', 'WesBanco', 'Floor-Plan Fraud', 'Pennsylvania', 'White-Collar Crime'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'LW Automotive McCandless Township shutdown and Lorne Farone felony Ferrari theft docket',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pennsylvania Exotic Car Dealer Charged with Felony Ferrari Theft After Bank Reports 60 Vehicles Missing',
    description:
      'Inside the $7.5M WesBanco floor-plan dispute, 60 missing exotics, and felony double-selling charges against LW Automotive owner Lorne Farone.',
    images: [OG_IMAGE],
  },
};

export default function LWAutomotiveFraudPage() {
  return (
    <>
      <NewsArticleSchema
        title="Pennsylvania Exotic Car Dealer Charged with Felony Ferrari Theft After Bank Reports 60 Vehicles Missing"
        description="Allegheny County deputies shut down LW Automotive in McCandless Township over a $7.5M WesBanco floor-plan dispute involving 60 missing exotic vehicles, as owner Lorne W. Farone faces felony charges for allegedly double-selling a $260,000 Ferrari."
        author="Carson Scott"
        authorUrl="https://www.objectivewire.org/authors/carson-scott"
        publishedTime="2026-12-10T12:00:00Z"
        modifiedTime="2026-12-10T12:00:00Z"
        articleUrl={PAGE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Investigations"
        keywords={[
          'LW Automotive Lorne Farone felony charges',
          'MJ-05236-CR-0000073-2026',
          'WesBanco 60 missing vehicles',
          'McCandless Township dealership seizure',
        ]}
      />

      <NewsArticle
        title="Pennsylvania Exotic Car Dealer Charged with Felony Ferrari Theft After Bank Reports 60 Vehicles Missing"
        subtitle="A November 20 Allegheny County sheriff’s raid shuttered LW Automotive on Perry Highway over $7.5 million in disputed WesBanco floor-plan financing—weeks after Cranberry Township police charged owner Lorne W. Farone with selling the same $260,000 Ferrari twice."
        category="Investigations"
        categoryColor="red"
        topicTag="investigations"
        publishDate={PUBLISH_DATE_DISPLAY}
        readTime="6 min read"
        author={{
          name: 'Carson Scott',
          role: 'Chief Investigative Writer, Objective Wire',
          authorSlug: 'carson-scott',
        }}
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'U.S. Investigations', item: '/local/us-news' },
          { name: 'LW Automotive Fraud Case', item: SLUG },
        ]}
        keyTakeaways={[
          'Cranberry Township police filed felony charges (Docket MJ-05236-CR-0000073-2026) on Nov. 3, 2026 against LW Automotive owner Lorne W. Farone for theft by deception and receiving stolen property.',
          'Prosecutors allege Farone sold a 2024 Ferrari valued at $260,000 to a leasing company, kept both the funds and the title, and resold the same vehicle at auction for nearly $300,000.',
          'On Nov. 20, 2026, Allegheny County sheriff’s deputies executed a civil court order shutting down LW Automotive on Perry Highway and seizing remaining inventory.',
          'Lender WesBanco provided $7.5 million in floor-plan financing backed by 140 vehicles and reported to the court that 60 vehicles are missing, including a $350,000 Lamborghini, a $295,000 Porsche 911, and a ~$150,000 Ferrari.',
          'In Dec. 7–8, 2026 reporting, a former employee alleged exotics were shuffled between off-site storage units, some supercars were gutted, and two stolen vehicles went unreported, while consignment and retail customers report missing vehicles.',
        ]}
        keyTakeawaysColor="red"
        faqItems={[
          {
            question: 'What is Lorne W. Farone charged with in Docket MJ-05236-CR-0000073-2026?',
            answer:
              'Cranberry Township police filed felony charges on November 3, 2026 for theft by deception and receiving stolen property, alleging Farone sold a $260,000 2024 Ferrari to a leasing company, retained the title and money, and resold the same vehicle at auction for nearly $300,000.',
          },
          {
            question: 'Why did Allegheny County deputies shut down LW Automotive?',
            answer:
              'On November 20, 2026, deputies executed a civil court order shutting down the Perry Highway dealership and seizing remaining inventory after floor-plan lender WesBanco reported that 60 of the 140 vehicles backing its $7.5 million credit line were missing.',
          },
        ]}
        tags={['LW Automotive', 'Lorne Farone', 'WesBanco', 'Floor-Plan Fraud', 'Pennsylvania', 'White-Collar Crime']}
        slug="pennsylvania-lw-automotive-ferrari-theft-wesbanco-fraud"
        url={PAGE_URL}
        thumbnail={{
          src: OG_IMAGE,
          alt: 'LW Automotive McCandless Township shutdown and Lorne Farone felony Ferrari theft docket',
        }}
        sidebarMedia={[
          {
            type: 'youtube',
            title: 'Customer suspects his car is one of 60 missing after high-end dealership shut down, owner charged',
            url: 'https://www.youtube.com/watch?v=N9mJVNiiRbg',
            source: 'WPXI 11 Investigates',
          },
        ]}
      >
        <p className="lead font-medium text-lg text-neutral-800 dark:text-neutral-200">
          <strong>McCANDLESS TOWNSHIP, Pa.</strong> — On November 20, 2026, Allegheny County sheriff&apos;s deputies locked the doors of <strong>LW Automotive</strong> along Perry Highway outside Pittsburgh and seized its remaining showroom of Ferraris, Lamborghinis, and Maybachs. That civil enforcement action followed a November 3 criminal complaint accusing dealership owner <strong>Lorne W. Farone</strong> of selling the exact same $260,000 Ferrari twice—while lender <strong>WesBanco</strong> told the court that 60 vehicles securing a $7.5 million credit line are unaccounted for.
        </p>

        <div className="my-8 rounded-xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <h3 className="text-sm font-bold uppercase tracking-wider text-red-600 dark:text-red-400 mb-4">
            LW Automotive Investigation Matrix
          </h3>
          <pre className="font-mono text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 overflow-x-auto whitespace-pre p-2 leading-relaxed">
{`LW AUTOMOTIVE & LORNE W. FARONE CASE PROFILE
├── Dealership & Owner     │ LW Automotive (Perry Hwy, McCandless Twp, PA) | Lorne W. Farone
├── Criminal Docket        │ MJ-05236-CR-0000073-2026 (Cranberry Twp Police, filed Nov. 3, 2026)
├── Civil Seizure          │ Nov. 20, 2026 — Allegheny County Sheriff shuts lot & seizes inventory
├── Floor-Plan Exposure    │ $7.5M WesBanco credit line (140 vehicles collateralized; 60 missing)
└── Next Court Milestones  │ Late-December 2026 civil hearing & January 2027 preliminary hearing`}
          </pre>
        </div>

        <h2>1. The Criminal Docket (MJ-05236-CR-0000073-2026)</h2>
        <p>
          According to felony charges filed by Cranberry Township police on November 3, 2026, Farone faces counts of <strong>theft by deception</strong> and <strong>receiving stolen property</strong>. Investigators allege Farone sold a <strong>2024 Ferrari</strong> valued at <strong>$260,000</strong> to a leasing company, retained both the sale proceeds and the vehicle&apos;s title, and subsequently resold the exact same Ferrari at auction for nearly <strong>$300,000</strong>.
        </p>
        <p>
          The criminal complaint sets up a January 2027 preliminary hearing, where prosecutors will outline the title trail, auction transfer records, and payment flows between the leasing buyer and the auction house. (All defendants are presumed innocent unless and until proven guilty in a court of law.)
        </p>

        <h2>2. Inside the $7.5 Million WesBanco Collateral Gap</h2>
        <p>
          In parallel civil proceedings that prompted the November 20 sheriff&apos;s seizure, lender <strong>WesBanco</strong> reported that it had extended <strong>$7.5 million</strong> in floor-plan inventory financing to LW Automotive backed by <strong>140 vehicles</strong> as collateral. When auditors and court officers accounted for the lot, WesBanco reported that <strong>60 of those vehicles were missing</strong>—including a <strong>$350,000 Lamborghini</strong>, a <strong>$295,000 Porsche 911</strong>, and an approximately <strong>$150,000 Ferrari</strong>.
        </p>
        <p>
          In automotive floor-plan lending, a dealership becomes &ldquo;out of trust&rdquo; when collateralized vehicles are sold or moved without remitting payoff funds to the lender to release the lien. That creates a direct legal collision between the secured lender&apos;s replevin rights, retail or consignment buyers who paid for vehicles without receiving clear titles, and criminal restitution claims. A late-December civil court hearing is keeping the dealership&apos;s doors locked while inventory accounting continues.
        </p>

        <h2>3. Whistleblower Allegations &amp; Caught-in-the-Middle Customers</h2>
        <p>
          Fallout widened on December 7–8, 2026, when a former LW Automotive employee told WPXI&apos;s 11 Investigates that high-end vehicles were routinely shuffled between off-site storage units to conceal them, certain supercars were stripped of parts, and two stolen vehicles—a <strong>BMW</strong> and a <strong>Maybach</strong>—went unreported to police and insurers. Those allegations mirror patterns that frequently draw federal wire-fraud and bank-fraud scrutiny alongside state charges.
        </p>
        <p>
          Meanwhile, individual consignment and trade-in customers have begun stepping forward, fearing their personal vehicles are among the 60 missing cars. For affected buyers and consignors in Pennsylvania, verifying vehicle title and lien records through PennDOT and documenting all purchase agreements, wire confirmations, and consignment contracts is critical ahead of the late-December civil proceedings.
        </p>

        <div className="my-8 not-prose">
          <h3 className="text-base font-bold text-gray-900 mb-3">Local Broadcast Coverage</h3>
          <div className="aspect-video w-full overflow-hidden rounded-xl border border-gray-200 bg-black">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/N9mJVNiiRbg"
              title="Customer suspects his car is one of 60 missing after high-end dealership shut down, owner charged"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Broadcast report on an affected customer and the LW Automotive shutdown (WPXI / YouTube).
          </p>
        </div>

        <h2>Sources &amp; Court Records</h2>
        <ul>
          <li>Pennsylvania Magisterial District Court Docket: <strong>MJ-05236-CR-0000073-2026</strong> (Cranberry Township Police Department)</li>
          <li>Allegheny County Court of Common Pleas Civil Replevin &amp; Seizure Orders (WesBanco Floor-Plan Litigation)</li>
          <li>
            <a href="https://www.youtube.com/watch?v=N9mJVNiiRbg" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              WPXI 11 Investigates — Customer suspects his car is one of 60 missing after high-end dealership shut down, owner charged
            </a>
          </li>
        </ul>
      </NewsArticle>
    </>
  );
}

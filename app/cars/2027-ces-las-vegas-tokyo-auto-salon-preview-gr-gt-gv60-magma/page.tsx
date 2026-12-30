import type { Metadata } from 'next';
import Link from 'next/link';
import { NewsArticle } from '@/components/articles/NewsArticle';
import { NewsArticleSchema } from '@/components/articles/NewsArticleSchema';

export const revalidate = 86400;

const SLUG = '/cars/2027-ces-las-vegas-tokyo-auto-salon-preview-gr-gt-gv60-magma';
const ARTICLE_URL = `https://www.objectivewire.com${SLUG}`;
const OG_IMAGE = '/thumbnails/cars-2027-ces-las-vegas-tokyo-auto-salon-preview-gr-gt-gv60-magma.jpg';

export const metadata: Metadata = {
  title: '2027 CES Las Vegas & Tokyo Auto Salon Preview: Robotaxis, Toyota’s GR Lineup, and the 2027 Genesis GV60 Magma',
  description:
    'January 2027 kicks off with CES Las Vegas (Jan. 6–9) and Tokyo Auto Salon (Jan. 15–17). Preview the biggest mobility tech, Toyota’s GR Celica Rally1 and 2027 GR GT, plus the $69,950 Genesis GV60 Magma.',
  keywords: [
    '2027 CES Las Vegas and Tokyo Auto Salon preview',
    'CES 2027 mobility Waymo Uber Zoox',
    'Tokyo Auto Salon 2027 Toyota GR Celica Rally1',
    '2027 Toyota GR GT hybrid V8',
    '2027 Genesis GV60 Magma MSRP $69950',
    'Genesis GV60 Magma US allocation',
    'GR Corolla MORIZO RR',
  ],
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    title: '2027 CES Las Vegas & Tokyo Auto Salon Preview: Robotaxis, Toyota’s GR Lineup, and the 2027 Genesis GV60 Magma',
    description:
      'January 2027 kicks off with CES Las Vegas (Jan. 6–9) and Tokyo Auto Salon (Jan. 15–17). Preview the biggest mobility tech, Toyota’s GR Celica Rally1 and 2027 GR GT, plus the $69,950 Genesis GV60 Magma.',
    type: 'article',
    url: ARTICLE_URL,
    siteName: 'Objective Wire',
    authors: ['Jack Sterling'],
    publishedTime: '2027-01-01T14:00:00Z',
    modifiedTime: '2027-01-01T14:00:00Z',
    section: 'Cars',
    tags: ['CES 2027', 'Tokyo Auto Salon', 'Toyota GR GT', 'GR Celica Rally1', 'Genesis GV60 Magma', 'Waymo'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: '2027 CES Las Vegas and Tokyo Auto Salon preview featuring Toyota GR GT and Genesis GV60 Magma',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'January 2027’s Twin Auto Showdowns: Inside CES Las Vegas, Tokyo Auto Salon, and the Year’s Hottest Performance Launches',
    description:
      'Waymo, Uber, and Zoox headline CES 2027 (Jan. 6–9) before Toyota’s GR Celica Rally1, 2027 GR GT, and the $69,950 Genesis GV60 Magma take over January.',
    images: [OG_IMAGE],
  },
};

export default function CesTokyoAutoSalon2027PreviewPage() {
  return (
    <>
      <NewsArticleSchema
        title="2027 CES Las Vegas & Tokyo Auto Salon Preview: Robotaxis, Toyota’s GR Lineup, and the 2027 Genesis GV60 Magma"
        description="January 2027 kicks off with CES Las Vegas (Jan. 6–9) and Tokyo Auto Salon (Jan. 15–17). Preview the biggest mobility tech, Toyota’s GR Celica Rally1 and 2027 GR GT, plus the $69,950 Genesis GV60 Magma."
        author="Jack Sterling"
        authorUrl="https://www.objectivewire.org/authors/jack-sterling"
        publishedTime="2027-01-01T14:00:00Z"
        modifiedTime="2027-01-01T14:00:00Z"
        articleUrl={ARTICLE_URL}
        imageUrl={OG_IMAGE}
        imageWidth={1200}
        imageHeight={630}
        section="Cars"
        keywords={[
          '2027 CES Las Vegas and Tokyo Auto Salon preview',
          'CES 2027 mobility Waymo Uber Zoox',
          'Tokyo Auto Salon 2027 Toyota GR Celica Rally1',
          '2027 Toyota GR GT hybrid V8',
          '2027 Genesis GV60 Magma MSRP $69950',
        ]}
      />

      <NewsArticle
        title="2027 CES Las Vegas & Tokyo Auto Salon Preview: Autonomous Tech Meets Pure Performance"
        subtitle="Within the first three weeks of January 2027, CES in Las Vegas (Jan. 6–9) and the 45th Tokyo Auto Salon (Jan. 15–17) showcase the industry’s twin frontiers—robotaxis and agentic in-car AI versus Toyota’s GR Celica Rally1, the 2027 GR GT, and the $69,950 Genesis GV60 Magma."
        category="Cars"
        categoryColor="green"
        topicTag="automotive"
        publishDate="January 1, 2027"
        readTime="5 min read"
        author={{
          name: 'Jack Sterling',
          role: 'Automotive & Tech Reporter, Objective Wire',
          authorSlug: 'jack-sterling',
        }}
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Cars', item: '/cars' },
          { name: '2027 CES & Tokyo Auto Salon Preview', item: SLUG },
        ]}
        keyTakeaways={[
          'CES 2027 (Jan. 6–9 in Las Vegas) features its largest mobility footprint ever, anchored by Waymo Co-CEO Tekedra Mawakana’s Jan. 5 keynote alongside Uber’s CES debut, Zoox, Kodiak AI, and rare-earth-free VFI EV motors.',
          'The 45th Tokyo Auto Salon (Jan. 15–17 at Makuhari Messe) spotlights Toyota GAZOO Racing’s world premieres: the 300-hp GR Celica Rally1, GR Corolla MORIZO RR, and GR Yaris Elfyn Evans Edition.',
          'Toyota’s flagship 2027 GR GT—packing a 641-hp (650 PS) 4.0L twin-turbo hybrid V8 and 199+ mph top speed—enters its global launch year with key updates expected around Toyota’s Jan. 12 briefing.',
          'Genesis’s first high-performance production model, the 2027 GV60 Magma, starts at $69,950 MSRP with up to 641 hp, an 84 kWh battery, and 222 miles of EPA range, rolling out first to CA, NY, and NJ.',
        ]}
        keyTakeawaysColor="green"
        faqItems={[
          {
            question: 'When are CES 2027 and Tokyo Auto Salon 2027?',
            answer:
              'CES 2027 runs January 6–9, 2027 in Las Vegas (with Waymo’s keynote on January 5), followed by the 45th Tokyo Auto Salon on January 15–17, 2027 at Makuhari Messe in Chiba City, Japan.',
          },
          {
            question: 'What is Toyota GAZOO Racing unveiling at Tokyo Auto Salon 2027?',
            answer:
              'Toyota GAZOO Racing has confirmed world premieres for the 300-hp GR Celica Rally1 WRC machine, GR Corolla MORIZO RR, and GR Yaris Elfyn Evans Edition, alongside updates on the 641-hp 2027 Toyota GR GT.',
          },
          {
            question: 'How much does the 2027 Genesis GV60 Magma cost in the U.S.?',
            answer:
              'The 2027 Genesis GV60 Magma carries a starting MSRP of $69,950, delivering 600 hp standard (641 hp peak), 546 lb-ft of torque, and 222 miles of EPA-estimated range.',
          },
        ]}
        tags={['CES 2027', 'Tokyo Auto Salon', 'Toyota GR GT', 'GR Celica Rally1', 'Genesis GV60 Magma', 'Waymo']}
        slug="2027-ces-las-vegas-tokyo-auto-salon-preview-gr-gt-gv60-magma"
        url={ARTICLE_URL}
        thumbnail={{
          src: OG_IMAGE,
          alt: '2027 CES Las Vegas and Tokyo Auto Salon preview featuring Toyota GR GT and Genesis GV60 Magma',
        }}
        sidebarMedia={[
          {
            type: 'link',
            title: 'Objective Wire: 2027 Toyota GR GT Specs & Global Launch Overview',
            url: 'https://www.objectivewire.com/cars/toyota/gr-gt/2027',
            source: 'Objective Wire',
          },
          {
            type: 'link',
            title: 'Objective Wire: 2027 Genesis GV60 Magma 641-HP Performance EV',
            url: 'https://www.objectivewire.com/cars/genesis/gv60-magma-641hp-performance-ev-2027',
            source: 'Objective Wire',
          },
          {
            type: 'link',
            title: 'CES Official: Largest Mobility Footprint Ever at CES 2027',
            url: 'https://www.ces.tech/press-releases/largest-mobility-footprint-ever-at-ces-2027',
            source: 'CES Official',
          },
          {
            type: 'link',
            title: 'Toyota Global Newsroom: GAZOO Racing to Exhibit at Tokyo Auto Salon 2027',
            url: 'https://global.toyota/en/newsroom/corporate/45099625.html',
            source: 'Toyota Global',
          },
          {
            type: 'link',
            title: 'Genesis Newsroom USA: U.S. Pricing for 2027 GV60 Magma',
            url: 'https://www.genesisnewsusa.com/releases/562',
            source: 'Genesis Newsroom',
          },
        ]}
      >
        <p className="lead font-medium text-lg text-gray-800">
          The automotive calendar wastes zero time in 2027. Within the first three weeks of January, the industry&apos;s two most contrasting global showcases—<strong>CES 2027 in Las Vegas</strong> and the <strong>45th Tokyo Auto Salon in Japan</strong>—will set the tone for the entire year.
        </p>

        <p>
          In Nevada, the focus is squarely on software-defined vehicles, agentic in-car AI, and commercial robotaxis. Nine days later in Chiba, pure enthusiast culture takes over with twin-turbo hybrids, rally legends, and track-tuned hot hatches. Together with the Q1 U.S. showroom push for high-performance EVs like the <Link href="/cars/genesis/gv60-magma-641hp-performance-ev-2027" className="text-emerald-700 font-semibold hover:underline">2027 Genesis GV60 Magma</Link>, January is shaping up to be a banner month for car and tech fans alike.
        </p>

        <h2>Part 1: CES 2027 Las Vegas (January 6–9) — The Largest Mobility Footprint Ever</h2>
        <p>
          Running <strong>January 6–9, 2027</strong>, CES is leaning harder into automotive tech than ever before, boasting its largest mobility footprint to date:
        </p>
        <ul>
          <li>
            <strong>Robotaxis Take Center Stage:</strong> Autonomous mobility leads the show before the floor even opens, with <strong>Waymo Co-CEO Tekedra Mawakana</strong> delivering a keynote on <strong>Tuesday, January 5, at 6:30 p.m.</strong> <strong>Uber</strong> is making its first-ever CES appearance, joined by Amazon-owned <strong>Zoox</strong> (already running robotaxis in Las Vegas) and autonomous trucking firm <strong>Kodiak AI</strong>. Supplier Valeo will also demo wireless charging built specifically for driverless taxi fleets.
          </li>
          <li>
            <strong>Software-Defined Vehicles &amp; Agentic AI:</strong> Dedicated Mobility Stage programming (presented by Bosch) will center on &ldquo;Agentic AI&rdquo; inside the cabin, next-generation vehicle interfaces, 5G Lite connectivity, and turning EVs into grid-connected energy assets.
          </li>
          <li>
            <strong>Next-Gen EV Hardware:</strong> Beyond screens and autonomy, major drivetrain breakthroughs are on display—including <strong>Niron Magnetics</strong> showcasing a first-of-its-kind, rare-earth-free Variable Flux Intensifying (VFI) EV traction motor currently undergoing validation with Stellantis.
          </li>
        </ul>

        <h2>Part 2: Tokyo Auto Salon 2027 (January 15–17) — Toyota GAZOO Racing Steals the Show</h2>
        <p>
          Held at Makuhari Messe in Chiba City from <strong>January 15–17, 2027</strong>, the 45th Tokyo Auto Salon remains the epicenter of JDM tuning and factory motorsports. Once again, <strong>Toyota GAZOO Racing (Halls 9–10)</strong> is bringing the heaviest firepower, confirming three major world premieres alongside its broader 2027 performance roadmap:
        </p>
        <ul>
          <li>
            <strong>GR Celica Rally1 (World Premiere):</strong> Marking the return of the iconic Celica nameplate after more than 20 years, this 300-hp, 1.6-liter three-cylinder competition machine is built to tackle the 2027 World Rally Championship (WRC).
          </li>
          <li>
            <strong>GR Corolla MORIZO RR &amp; GR Yaris Elfyn Evans Edition:</strong> Two new special-edition hot hatches making their world debuts, joined on the stand by the GRMN Corolla.
          </li>
          <li>
            <strong>The <Link href="/cars/toyota/gr-gt/2027" className="text-emerald-700 font-semibold hover:underline">2027 Toyota GR GT</Link> Watch:</strong> Following its auto show debut at Tokyo Auto Salon 2026, Toyota&apos;s flagship 2027 GR GT—a &ldquo;road-legal race car&rdquo; packing a <strong>641-hp (650 PS) 4.0-liter twin-turbo hybrid V8</strong>, 8-speed automatic, and a claimed top speed over 199 mph (320 km/h)—enters its anticipated 2027 global launch year. Enthusiasts will be watching Toyota&apos;s January 12 pre-show press briefing and Makuhari Messe showcase closely for final production and delivery updates.
          </li>
        </ul>

        <h2>Q1 Spotlight: 2027 Genesis GV60 Magma ($69,950 MSRP)</h2>
        <p>
          Bridging the gap between CES&apos;s electric future and Tokyo&apos;s track-focused ethos is Genesis&apos;s first-ever high-performance production model: the <strong>2027 Genesis GV60 Magma</strong>.
        </p>
        <ul>
          <li>
            <strong>Pricing &amp; Power:</strong> Priced at a starting MSRP of <strong>$69,950</strong>, the all-wheel-drive GV60 Magma pairs an <strong>84 kWh battery</strong> with dual motors (166 kW front / 282 kW rear) delivering <strong>600 horsepower standard</strong>, <strong>546 lb-ft of torque</strong>, and up to <strong>641 horsepower at peak output</strong> alongside an EPA-estimated <strong>222 miles of range</strong>.
          </li>
          <li>
            <strong>U.S. Allocation &amp; Rollout:</strong> Following its initial launch allocations at select Genesis retailers in <strong>California, New York, and New Jersey</strong>, the GV60 Magma&apos;s early-2027 showroom rollout puts it squarely in the crosshairs of performance EV buyers looking for a luxury alternative to the Hyundai Ioniq 5 N.
          </li>
        </ul>

        <div className="my-8 rounded-xl border border-emerald-200 bg-emerald-50/50 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-900 mb-3">
            January 2027 Auto Preview Quick Intel Grid
          </h3>
          <pre className="font-mono text-xs sm:text-sm text-gray-800 overflow-x-auto whitespace-pre leading-relaxed">
{`January 2027 Auto Preview Quick Intel Grid
├── CES 2027 (Las Vegas): Jan. 6–9, 2027 (Waymo Keynote Jan. 5) — Robotaxis, SDVs, Agentic AI
├── Tokyo Auto Salon 2027: Jan. 15–17, 2027 (Makuhari Messe) — GR Celica Rally1 & GR Hot Hatches
├── 2027 Toyota GR GT: 641 hp (650 PS) 4.0L Twin-Turbo Hybrid V8 | Expected 2027 global launch
├── 2027 Genesis GV60 Magma: $69,950 Starting MSRP | Up to 641 hp | 84 kWh Battery | 222-mi Range
└── GV60 Magma U.S. Launch: Select retailers in CA, NY, and NJ leading early-2027 allocations`}
          </pre>
        </div>

        <h2>Verifiable Sources &amp; Further Reading</h2>
        <ul>
          <li>
            CES Official:{' '}
            <a href="https://www.ces.tech/press-releases/largest-mobility-footprint-ever-at-ces-2027" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Largest Mobility Footprint Ever at CES 2027
            </a>
          </li>
          <li>
            Mashable:{' '}
            <a href="https://mashable.com/tech/ces-2027-car-trends-to-expect" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              CES 2027: Car Trends on the Horizon
            </a>
          </li>
          <li>
            Toyota Global Newsroom:{' '}
            <a href="https://global.toyota/en/newsroom/corporate/45099625.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              GAZOO Racing to Exhibit at Tokyo Auto Salon 2027
            </a>
          </li>
          <li>
            Car and Driver:{' '}
            <a href="https://www.caranddriver.com/news/a74813152/toyota-gr-celica-rally1-debut/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              300-HP Toyota GR Celica Rally Car to Debut at Tokyo Auto Salon
            </a>
          </li>
          <li>
            Genesis Newsroom USA:{' '}
            <a href="https://www.genesisnewsusa.com/releases/562" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Genesis Reveals U.S. Pricing for GV60 Magma, Brand&apos;s First High-Performance Model
            </a>
          </li>
        </ul>
      </NewsArticle>
    </>
  );
}

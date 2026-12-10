import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getAllEntries, type ContentEntry } from '@/lib/registry-service';
import { getActiveSite, getActiveSiteConfig } from '@/lib/active-site';

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const config = getActiveSiteConfig();
  return {
    title: `${config.name} | ${config.tagline}`,
    description: config.description,
    alternates: { canonical: config.url },
    openGraph: {
      title: `${config.name} | ${config.tagline}`,
      description: config.description,
      type: 'website',
      url: config.url,
      siteName: config.name,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${config.name} | ${config.tagline}`,
      description: config.description,
    },
  };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function cleanImg(url: string | null | undefined): string | undefined {
  if (!url) return undefined;
  if (url.includes('${') || url.includes('/api/og') || url.includes('objectwire.com/og')) return undefined;
  return url.replace(/^https?:\/\/(?:www\.)?objectivewire\.(?:com|org)/i, '');
}

const CAT_COLORS: Record<string, string> = {
  'world-cup':      '#15803d',
  sports:           '#1d4ed8',
  mlb:              '#b91c1c',
  mls:              '#0f766e',
  'premier-league': '#4f46e5',
  golf:             '#047857',
  soccer:           '#166534',
  creator:          '#b45309',
  creators:         '#b45309',
  youtube:          '#dc2626',
  cars:             '#1e3a5f',
  entertainment:    '#7c3aed',
  culture:          '#be185d',
  news:             '#374151',
  local:            '#0891b2',
  blog:             '#1e3a5f',
  crime:            '#b91c1c',
};

function catColor(cat: string): string {
  return CAT_COLORS[cat.toLowerCase()] ?? '#111827';
}

function stripBrand(title: string): string {
  return title.replace(/\s*[|]\s*(ObjectWire|oWire|ZWire|Objective Wire)\s*$/i, '').trim();
}

function formatDate(dateStr: string): string {
  if (!dateStr || dateStr.startsWith('2020')) return '';
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function CategoryBadge({ category }: { category: string }) {
  return (
    <span
      className="inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white"
      style={{ backgroundColor: catColor(category) }}
    >
      {category}
    </span>
  );
}

// ─── Section Flag ─────────────────────────────────────────────────────────────

function SectionFlag({ label, href, color = '#111827' }: { label: string; href?: string; color?: string }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <div className="h-[3px] w-7 shrink-0" style={{ backgroundColor: color }} />
      <h2 className="font-serif font-bold text-xl text-gray-900 whitespace-nowrap">{label}</h2>
      <div className="flex-1 h-px bg-gray-200" />
      {href && (
        <Link
          href={href}
          className="text-xs font-semibold uppercase tracking-wider text-gray-500 hover:text-gray-900 transition-colors whitespace-nowrap"
        >
          View all &rarr;
        </Link>
      )}
    </div>
  );
}

// ─── Ozone-Style Bordered Story Card ──────────────────────────────────────────

function StoryCard({
  article,
  priority = false,
}: {
  article: ContentEntry;
  priority?: boolean;
}) {
  const img = cleanImg(article.imageUrl);
  const dateLabel = formatDate(article.publishDate);

  return (
    <article className="group border border-gray-200 hover:border-gray-400 transition-colors bg-white flex flex-col">
      <Link href={article.slug} className="block aspect-video overflow-hidden bg-gray-100">
        {img ? (
          <div className="relative w-full h-full">
            <Image
              src={img}
              alt={stripBrand(article.title)}
              fill
              priority={priority}
              loading={priority ? undefined : 'lazy'}
              className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100">
            <span className="font-serif font-black text-4xl text-gray-300">oW</span>
          </div>
        )}
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <CategoryBadge category={article.category} />
        </div>
        <Link href={article.slug} className="mt-2 mb-2 flex-1">
          <h3 className="font-serif font-bold text-base leading-snug text-gray-900 group-hover:text-gray-700 transition-colors line-clamp-3">
            {stripBrand(article.title)}
          </h3>
        </Link>
        <div className="flex items-center gap-2 text-xs text-gray-400 pt-2 border-t border-gray-100 mt-auto">
          {article.author && <span className="text-gray-600 font-medium truncate">{article.author}</span>}
          {dateLabel && <span className="shrink-0">&middot; {dateLabel}</span>}
        </div>
      </div>
    </article>
  );
}

// ─── Headline Row ─────────────────────────────────────────────────────────────

function HeadlineRow({ article }: { article: ContentEntry }) {
  const img = cleanImg(article.imageUrl);
  const dateLabel = formatDate(article.publishDate);

  return (
    <Link
      href={article.slug}
      className="group flex items-start gap-3 py-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors -mx-2 px-2 rounded"
    >
      {img && (
        <div className="relative w-20 h-14 overflow-hidden shrink-0 bg-gray-100 rounded">
          <Image src={img} alt={stripBrand(article.title)} fill loading="lazy" className="object-cover" sizes="80px" />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <CategoryBadge category={article.category} />
        <h4 className="font-serif font-bold text-sm leading-snug mt-1 text-gray-900 group-hover:text-gray-700 transition-colors line-clamp-2">
          {stripBrand(article.title)}
        </h4>
        <p className="text-xs text-gray-400 mt-0.5">
          {article.author}{dateLabel ? ` · ${dateLabel}` : ''}
        </p>
      </div>
    </Link>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function HomePage() {
  const allEntries = await getAllEntries();
  const activeSite = getActiveSite();
  const siteConfig = getActiveSiteConfig();

  const SKIP = new Set(['meta', 'support', 'legal', 'services', 'service']);
  const articles = allEntries
    .filter((e) => {
      const parts = e.slug.split('/').filter(Boolean);
      return (
        parts.length >= 2 &&
        !e.slug.includes('[') &&
        !SKIP.has(e.category.toLowerCase()) &&
        !e.publishDate.startsWith('2020')
      );
    })
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());

  // ── org-specific buckets (Texas Investigations) ──────────────────────────
  const isAustin   = (e: ContentEntry) => e.slug.includes('/austin');
  const isHouston  = (e: ContentEntry) => e.slug.includes('/houston');
  const isTxState  = (e: ContentEntry) =>
    e.slug.includes('/greater-texas') ||
    e.slug.startsWith('/blog') ||
    (!isAustin(e) && !isHouston(e));

  const austinNews   = articles.filter(isAustin).slice(0, 4);
  const houstonNews  = articles.filter(isHouston).slice(0, 4);
  const stateNews    = articles.filter(isTxState).slice(0, 4);

  // ── main-specific buckets (Sports, Cars, Creators) ───────────────────────
  const isWC      = (e: ContentEntry) => e.slug.startsWith('/world-cup') || e.category.toLowerCase() === 'world-cup';
  const isSports  = (e: ContentEntry) =>
    ['mlb', 'mls', 'soccer', 'golf', 'premier-league', 'sports'].includes(e.category.toLowerCase()) ||
    ['/mlb', '/mls', '/soccer', '/golf', '/premier-league'].some((p) => e.slug.startsWith(p));
  const isCreator = (e: ContentEntry) =>
    e.category.toLowerCase() === 'creator' || e.slug.startsWith('/creator') || e.slug.startsWith('/influencer');
  const isYouTube = (e: ContentEntry) =>
    e.category.toLowerCase() === 'youtube' || e.slug.startsWith('/youtube');
  const isCars    = (e: ContentEntry) =>
    e.category.toLowerCase() === 'cars' || e.slug.startsWith('/cars');

  const hero       = articles[0] ?? null;
  const secondary  = articles.slice(1, 5);
  const latestGrid = articles.slice(5, 13);
  const worldCup   = articles.filter(isWC).slice(0, 6);
  const sports     = articles.filter((e) => isSports(e) && !isWC(e)).slice(0, 6);
  const creators   = articles.filter(isCreator).slice(0, 6);
  const youtube    = articles.filter(isYouTube).slice(0, 4);
  const cars       = articles.filter(isCars).slice(0, 4);

  const navStrip =
    activeSite === 'org'
      ? [
          { label: 'All',            href: '/' },
          { label: 'Houston',        href: '/local/houston' },
          { label: 'Austin',         href: '/local/austin' },
          { label: 'Greater Texas',  href: '/local/greater-texas' },
          { label: 'Investigations', href: '/blog' },
          { label: 'Crime',          href: '/crime' },
        ]
      : [
          { label: 'All',            href: '/' },
          { label: 'World Cup 2026', href: '/world-cup' },
          { label: 'MLB',            href: '/mlb' },
          { label: 'MLS',            href: '/mls' },
          { label: 'Premier League', href: '/premier-league' },
          { label: 'Golf',           href: '/golf' },
          { label: 'Cars',           href: '/cars' },
          { label: 'Creators',       href: '/creator' },
          { label: 'News',           href: '/news' },
        ];

  const heroImg = hero ? cleanImg(hero.imageUrl) : undefined;

  const siteSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsMediaOrganization',
    name: siteConfig.name,
    alternateName: 'oWire',
    url: siteConfig.url,
    description: siteConfig.description,
    foundingDate: '2024',
    email: siteConfig.email,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />

      <div className="bg-white min-h-screen">
        {/* ── Category strip (Ozone style) ───────────────────────────────── */}
        <div className="border-b border-gray-100 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex gap-0 overflow-x-auto scrollbar-none">
              {navStrip.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="shrink-0 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-gray-600 hover:text-gray-900 hover:bg-white border-b-2 border-transparent hover:border-gray-900 transition-all"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          {/* ── Hero + secondary stack (Ozone framed grid) ───────────────── */}
          {hero && (
            <section aria-label="Featured stories" className="grid lg:grid-cols-3 gap-0 border border-gray-200 mb-10">
              {/* Hero */}
              <div className="lg:col-span-2 lg:border-r border-b lg:border-b-0 border-gray-200">
                <Link href={hero.slug} className="block aspect-video overflow-hidden bg-gray-100">
                  {heroImg ? (
                    <div className="relative w-full h-full">
                      <Image
                        src={heroImg}
                        alt={stripBrand(hero.title)}
                        fill
                        priority
                        className="object-cover hover:scale-[1.02] transition-transform duration-500"
                        sizes="(max-width: 1024px) 100vw, 66vw"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100">
                      <span className="font-serif font-black text-7xl text-gray-300">oW</span>
                    </div>
                  )}
                </Link>
                <div className="p-6 lg:p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <CategoryBadge category={hero.category} />
                  </div>
                  <Link href={hero.slug}>
                    <h1 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight text-gray-900 hover:text-gray-700 transition-colors mb-3">
                      {stripBrand(hero.title)}
                    </h1>
                  </Link>
                  {hero.description && (
                    <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-4 font-serif italic line-clamp-3">
                      {hero.description}
                    </p>
                  )}
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    {hero.author && <span className="font-semibold text-gray-700">{hero.author}</span>}
                    <span>{formatDate(hero.publishDate)}</span>
                  </div>
                </div>
              </div>

              {/* Secondary stack (with thumbnails) */}
              <div className="flex flex-col divide-y divide-gray-200">
                {secondary.map((a) => {
                  const thumb = cleanImg(a.imageUrl);
                  return (
                    <div key={a.slug} className="p-5 hover:bg-gray-50 transition-colors flex gap-3.5 items-start">
                      {thumb && (
                        <Link href={a.slug} className="shrink-0 w-24 h-16 overflow-hidden rounded bg-gray-100 relative block">
                          <Image src={thumb} alt={stripBrand(a.title)} fill className="object-cover" sizes="96px" />
                        </Link>
                      )}
                      <div className="min-w-0 flex-1">
                        <CategoryBadge category={a.category} />
                        <Link href={a.slug}>
                          <h3 className="font-serif font-bold text-sm leading-snug text-gray-900 hover:text-gray-700 mt-1.5 line-clamp-3">
                            {stripBrand(a.title)}
                          </h3>
                        </Link>
                        <p className="text-xs text-gray-400 mt-1">
                          {a.author ? `${a.author} · ` : ''}{formatDate(a.publishDate)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* ── Latest Stories Grid (Ozone 4-column grid) ────────────────── */}
          {latestGrid.length > 0 && (
            <section aria-label="Latest stories" className="mb-12">
              <SectionFlag label="Latest Stories" href={activeSite === 'org' ? '/blog' : '/news'} color="#111827" />
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {latestGrid.map((a, i) => (
                  <StoryCard key={a.slug} article={a} priority={i < 2} />
                ))}
              </div>
            </section>
          )}

          {/* ── ORG SITE: TEXAS INVESTIGATIONS LAYOUT ──────────────────── */}
          {activeSite === 'org' && (
            <>
              {houstonNews.length > 0 && (
                <section aria-label="Houston Investigations" className="mb-12">
                  <SectionFlag label="Houston Investigations" href="/local/houston" color="#ea580c" />
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {houstonNews.map((a) => (
                      <StoryCard key={a.slug} article={a} />
                    ))}
                  </div>
                </section>
              )}

              {austinNews.length > 0 && (
                <section aria-label="Austin Public Interest" className="mb-12">
                  <SectionFlag label="Austin & Central Texas" href="/local/austin" color="#0891b2" />
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {austinNews.map((a) => (
                      <StoryCard key={a.slug} article={a} />
                    ))}
                  </div>
                </section>
              )}

              {stateNews.length > 0 && (
                <section aria-label="Statewide Texas Investigations" className="mb-8">
                  <SectionFlag label="Texas Statewide Investigations" href="/blog" color="#1e3a5f" />
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stateNews.map((a) => (
                      <StoryCard key={a.slug} article={a} />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}

          {/* ── MAIN SITE: SPORTS, CREATORS, CARS, WORLD CUP ───────────── */}
          {activeSite === 'main' && (
            <>
              {/* ── WORLD CUP 2026 ──────────────────────────────────────────── */}
              {worldCup.length > 0 && (
                <section aria-label="World Cup 2026" className="mb-12">
                  <SectionFlag label="World Cup 2026" href="/world-cup" color="#15803d" />
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {worldCup.slice(0, 4).map((a) => (
                      <StoryCard key={a.slug} article={a} />
                    ))}
                  </div>
                </section>
              )}

              {/* ── SPORTS | CREATORS (two-col) ──────────────────────────────── */}
              {(sports.length > 0 || creators.length > 0) && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 pt-4 border-t border-gray-200">
                  {sports.length > 0 && (
                    <section aria-label="Sports">
                      <SectionFlag label="Sports" href="/mlb" color="#1d4ed8" />
                      <div className="grid sm:grid-cols-2 gap-5 mb-4">
                        {sports.slice(0, 2).map((a) => (
                          <StoryCard key={a.slug} article={a} />
                        ))}
                      </div>
                      <div>
                        {sports.slice(2).map((a) => (
                          <HeadlineRow key={a.slug} article={a} />
                        ))}
                      </div>
                    </section>
                  )}

                  {(creators.length > 0 || youtube.length > 0) && (
                    <section aria-label="Creators and YouTube">
                      <SectionFlag label="Creators & YouTube" href="/creator" color="#b45309" />
                      <div className="grid sm:grid-cols-2 gap-5 mb-4">
                        {creators.slice(0, 2).map((a) => (
                          <StoryCard key={a.slug} article={a} />
                        ))}
                      </div>
                      <div>
                        {[...creators.slice(2), ...youtube].slice(0, 4).map((a) => (
                          <HeadlineRow key={a.slug} article={a} />
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              )}

              {/* ── CARS ────────────────────────────────────────────────────── */}
              {cars.length > 0 && (
                <section aria-label="Cars and Supercars" className="pt-4 border-t border-gray-200">
                  <SectionFlag label="Cars & Supercars" href="/cars" color="#1e3a5f" />
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {cars.map((a) => (
                      <StoryCard key={a.slug} article={a} />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </main>

        {/* ── EDITORIAL FOOTER STRIP ──────────────────────────────────────── */}
        <footer className="border-t-2 border-gray-900 bg-gray-50 py-8 mt-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="font-serif font-black text-2xl text-gray-900 block">{siteConfig.name}</span>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-gray-400 mt-1 block">
                {activeSite === 'org'
                  ? 'Nonprofit Investigative Newsroom · Documented Field Work · Named Authors'
                  : 'Accuracy Over Speed · Primary Sources Only · Named Authors'}
              </span>
            </div>
            <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer links">
              {[
                { href: '/about',               label: 'About' },
                { href: '/editorial-standards', label: 'Editorial Standards' },
                { href: '/corrections',         label: 'Corrections' },
                { href: '/authors',             label: 'Authors' },
                { href: '/site-index',          label: 'Site Index' },
                { href: '/rss.xml',             label: 'RSS' },
              ].map(({ href, label }) => (
                <Link key={href} href={href} className="text-xs font-mono uppercase tracking-widest text-gray-500 hover:text-gray-900 transition-colors">
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </footer>
      </div>
    </>
  );
}

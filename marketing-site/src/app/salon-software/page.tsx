import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CITY_PAGES } from "@/lib/seo-enhancements";
import { Breadcrumbs, breadcrumbJsonLdFromCrumbs } from "@/components/seo/Breadcrumbs";
import { SITE_URL } from "@/lib/site";

export const metadata = {
  title: "Salon Software by City — Aura CRM/POS India",
  description: "Find Aura salon software resources for Indian cities: booking, POS, GST billing, CRM, staff, inventory and marketing workflows.",
  alternates: { canonical: `${SITE_URL}/salon-software` },
};

export default function SalonSoftwareIndexPage() {
  const crumbs = [{ name: "Home", href: "/" }, { name: "Salon Software", href: "/salon-software" }];
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Salon Software by City",
    url: `${SITE_URL}/salon-software`,
    hasPart: CITY_PAGES.map((city) => ({ "@type": "WebPage", name: `Salon software in ${city.name}`, url: `${SITE_URL}/salon-software/${city.slug}` })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLdFromCrumbs(crumbs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection) }} />
      <section className="bg-[var(--aura-off-white)] py-8 sm:py-16 md:py-28">
        <Container>
          <Breadcrumbs crumbs={crumbs} />
          <h1 className="text-3xl font-bold tracking-[-0.04em] sm:text-4xl">Salon software by city</h1>
          <p className="mt-3 max-w-2xl text-[var(--aura-body)] sm:mt-4">Local landing pages for Indian salons looking for booking, POS, CRM, staff, inventory and marketing workflows.</p>
          {/* 📱 Mobile: Swipeable Tiny City Pills */}
          <div className="mt-5 flex gap-2 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory sm:hidden">
            {CITY_PAGES.map((city) => (
              <Link
                key={city.slug}
                href={`/salon-software/${city.slug}`}
                className="shrink-0 snap-start rounded-full bg-white px-4 py-2 text-xs font-bold text-[var(--aura-heading)] shadow-xs border border-purple-100 active:scale-95 transition-transform whitespace-nowrap"
              >
                📍 {city.name}
              </Link>
            ))}
          </div>

          {/* 💻 Desktop: 4-column Grid */}
          <div className="mt-10 hidden sm:grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CITY_PAGES.map((city) => (
              <Link key={city.slug} href={`/salon-software/${city.slug}`} className="rounded-2xl bg-white p-4 font-semibold text-[var(--aura-heading)] shadow-[var(--aura-shadow-sm)] hover:border-[var(--aura-purple)]/30 hover:-translate-y-0.5 transition-all">
                {city.name}
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

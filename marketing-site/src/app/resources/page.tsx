import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { RESOURCE_HUBS } from "@/lib/authority-assets";
import { Breadcrumbs, breadcrumbJsonLdFromCrumbs } from "@/components/seo/Breadcrumbs";
import { SITE_URL } from "@/lib/site";

export const metadata = {
  title: "Salon Resources — Guides, Templates, Calculators & Glossary",
  description: "Explore Aura salon resources by topic: billing, staff, inventory, marketing and CRM workflows.",
  alternates: { canonical: `${SITE_URL}/resources` },
};

export default function ResourcesPage() {
  const crumbs = [{ name: "Home", href: "/" }, { name: "Resources", href: "/resources" }];
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Salon Resources",
    url: `${SITE_URL}/resources`,
    hasPart: RESOURCE_HUBS.map((hub) => ({ "@type": "WebPage", name: hub.title, url: `${SITE_URL}/resources/${hub.slug}` })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLdFromCrumbs(crumbs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection) }} />
      <section className="bg-white py-8 sm:py-16 md:py-28">
        <Container>
          <Breadcrumbs crumbs={crumbs} />
          <h1 className="text-4xl font-bold tracking-[-0.04em]">Salon resources</h1>
          <p className="mt-4 max-w-2xl text-[var(--aura-body)]">Topic hubs for salon owners who want practical guides, calculators, templates and workflows in one place.</p>
          {/* Mobile Swipeable View */}
          <div className="mt-6 md:hidden">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--aura-purple)]">
                Hubs ({RESOURCE_HUBS.length})
              </span>
              <span className="text-[11px] text-[var(--aura-muted)]">Swipe →</span>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-4 pt-1 scrollbar-none snap-x snap-mandatory -mx-4 px-4">
              {RESOURCE_HUBS.map((hub) => (
                <Link
                  key={hub.slug}
                  href={`/resources/${hub.slug}`}
                  className="w-[72vw] max-w-[260px] shrink-0 snap-start rounded-2xl border border-[var(--aura-border)] bg-white p-4 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <h2 className="text-base font-bold text-[var(--aura-heading)] leading-snug">{hub.title}</h2>
                    <p className="mt-2 text-xs text-[var(--aura-body)] line-clamp-2">{hub.focus}</p>
                  </div>
                  <span className="mt-3 text-xs font-semibold text-[var(--aura-purple)]">Explore Hub →</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop Grid View */}
          <div className="mt-10 hidden md:grid gap-5 md:grid-cols-3">
            {RESOURCE_HUBS.map((hub) => (
              <Link key={hub.slug} href={`/resources/${hub.slug}`} className="rounded-3xl border border-[var(--aura-border)] p-6 shadow-[var(--aura-shadow-sm)] hover:border-[var(--aura-purple)]/40 hover:shadow-md transition-all">
                <h2 className="text-xl font-bold">{hub.title}</h2>
                <p className="mt-2 text-sm text-[var(--aura-body)]">{hub.focus}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

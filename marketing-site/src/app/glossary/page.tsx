import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { GLOSSARY_TERMS } from "@/lib/authority-assets";
import { TrustSignals } from "@/components/seo/TrustSignals";
import { SITE_URL } from "@/lib/site";

export const metadata = {
  title: "Salon Software Glossary — Aura",
  description: "Definitions for salon CRM, Client 360, average ticket, reorder point, service recipes and no-show rate.",
  alternates: { canonical: `${SITE_URL}/glossary` },
};
export default function GlossaryPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "Salon Software Glossary",
    hasDefinedTerm: GLOSSARY_TERMS.map((item) => ({
      "@type": "DefinedTerm",
      name: item.term,
      description: item.definition,
      url: `${SITE_URL}/glossary/${item.slug}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-white py-16 md:py-28">
        <Container>
          <h1 className="text-3xl font-bold tracking-[-0.04em] md:text-4xl">Salon software glossary</h1>
          <TrustSignals />

          {/* Mobile Swipeable View */}
          <div className="mt-6 md:hidden">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--aura-purple)]">
                Glossary Terms ({GLOSSARY_TERMS.length})
              </span>
              <span className="text-[11px] text-[var(--aura-muted)]">Swipe →</span>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-4 pt-1 scrollbar-none snap-x snap-mandatory -mx-4 px-4">
              {GLOSSARY_TERMS.map((item) => (
                <Link
                  key={item.slug}
                  href={`/glossary/${item.slug}`}
                  className="w-[72vw] max-w-[260px] shrink-0 snap-start rounded-2xl border border-[var(--aura-border)] bg-white p-4 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <h2 className="font-bold text-sm text-[var(--aura-heading)] leading-snug">{item.term}</h2>
                    <p className="mt-2 text-xs text-[var(--aura-body)] line-clamp-3">{item.definition}</p>
                  </div>
                  <span className="mt-3 text-xs font-semibold text-[var(--aura-purple)]">Read Definition →</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop Grid View */}
          <div className="mt-10 hidden md:grid gap-4 md:grid-cols-3">
            {GLOSSARY_TERMS.map((item) => (
              <Link
                key={item.slug}
                href={`/glossary/${item.slug}`}
                className="rounded-3xl border border-[var(--aura-border)] p-6 hover:border-[var(--aura-purple)]/40 hover:shadow-md transition-all"
              >
                <h2 className="font-bold">{item.term}</h2>
                <p className="mt-2 text-sm text-[var(--aura-body)]">{item.definition}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

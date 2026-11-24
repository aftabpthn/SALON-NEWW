import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CALCULATORS } from "@/lib/authority-assets";
import { TrustSignals } from "@/components/seo/TrustSignals";
import { SITE_URL } from "@/lib/site";

export const metadata = {
  title: "Salon Calculators — Revenue & Planning Tools",
  description:
    "Free salon business calculators for revenue projection, no-show loss, staff commission calculation and inventory reorder planning for Indian salons.",
  alternates: { canonical: `${SITE_URL}/calculators` },
};

export default function CalculatorsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: CALCULATORS.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}/calculators/${item.slug}`,
      name: item.title,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-white py-12 md:py-28">
        <Container>
          <div className="text-center sm:text-left">
            <h1 className="text-2xl sm:text-4xl font-bold tracking-[-0.04em]">Salon Business Calculators</h1>
            <p className="mt-2 text-xs sm:text-base text-[var(--aura-muted)]">Calculate revenue, no-show loss, commissions and stock reorders.</p>
          </div>
          <TrustSignals />

          {/* 📱 Mobile: Swipeable Tiny Calculator Cards */}
          <div className="mt-6 flex gap-2.5 overflow-x-auto pb-3 scrollbar-none snap-x snap-mandatory sm:hidden">
            {CALCULATORS.map((item) => (
              <Link
                key={item.slug}
                href={`/calculators/${item.slug}`}
                className="shrink-0 snap-center w-[72vw] max-w-[260px] rounded-2xl border border-[var(--aura-border)] bg-[#FAF8FC] p-4 shadow-xs active:scale-95 transition-transform flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full bg-purple-100 text-purple-700 text-[9px] font-bold px-2 py-0.5 mb-2">
                    Calculator
                  </span>
                  <h2 className="font-bold text-xs text-gray-900 leading-snug line-clamp-1">{item.title}</h2>
                  <p className="mt-1 text-[10px] text-[var(--aura-body)] line-clamp-2 leading-relaxed">Formula: {item.formula}</p>
                </div>
                <div className="mt-3 pt-2 border-t border-purple-100/60 flex items-center justify-between text-[10px] font-bold text-[var(--aura-purple)]">
                  <span>Open Tool</span>
                  <span>&rarr;</span>
                </div>
              </Link>
            ))}
          </div>

          {/* 💻 Desktop: 4-column Grid */}
          <div className="mt-10 hidden sm:grid gap-5 md:grid-cols-4">
            {CALCULATORS.map((item) => (
              <Link
                key={item.slug}
                href={`/calculators/${item.slug}`}
                className="rounded-3xl border border-[var(--aura-border)] p-6 shadow-[var(--aura-shadow-sm)] hover:border-[var(--aura-purple)]/40 hover:-translate-y-1 transition-all"
              >
                <h2 className="font-bold">{item.title}</h2>
                <p className="mt-3 text-sm text-[var(--aura-body)]">Formula: {item.formula}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

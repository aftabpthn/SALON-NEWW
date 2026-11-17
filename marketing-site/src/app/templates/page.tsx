import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { TEMPLATES } from "@/lib/authority-assets";
import { TrustSignals } from "@/components/seo/TrustSignals";
import { SITE_URL } from "@/lib/site";

export const metadata = {
  title: "Salon Templates & Checklists — Aura",
  description: "Practical salon templates for staff attendance, GST checks, bridal packages, inventory audits and consultation forms.",
  alternates: { canonical: `${SITE_URL}/templates` },
};
export default function TemplatesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: TEMPLATES.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}/templates/${item.slug}`,
      name: item.title,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-white py-12 md:py-28">
        <Container>
          <div className="text-center sm:text-left">
            <h1 className="text-2xl sm:text-4xl font-bold tracking-[-0.04em]">Salon SOPs & Policy Templates</h1>
            <p className="mt-2 text-xs sm:text-base text-[var(--aura-muted)]">Downloadable SOPs, attendance checklists and salon operation forms.</p>
          </div>
          <TrustSignals />

          {/* 📱 Mobile: Swipeable Tiny Template Cards */}
          <div className="mt-6 flex gap-2.5 overflow-x-auto pb-3 scrollbar-none snap-x snap-mandatory sm:hidden">
            {TEMPLATES.map((item) => (
              <Link
                key={item.slug}
                href={`/templates/${item.slug}`}
                className="shrink-0 snap-center w-[72vw] max-w-[260px] rounded-2xl border border-[var(--aura-border)] bg-[#FAF8FC] p-4 shadow-xs active:scale-95 transition-transform flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full bg-purple-100 text-purple-700 text-[9px] font-bold px-2 py-0.5 mb-2">
                    {item.category}
                  </span>
                  <h2 className="font-bold text-xs text-gray-900 leading-snug line-clamp-2">{item.title}</h2>
                </div>
                <div className="mt-3 pt-2 border-t border-purple-100/60 flex items-center justify-between text-[10px] font-bold text-[var(--aura-purple)]">
                  <span>View Checklist</span>
                  <span>&rarr;</span>
                </div>
              </Link>
            ))}
          </div>

          {/* 💻 Desktop: 3-column Grid */}
          <div className="mt-10 hidden sm:grid gap-5 md:grid-cols-3">
            {TEMPLATES.map((item) => (
              <Link
                key={item.slug}
                href={`/templates/${item.slug}`}
                className="rounded-3xl border border-[var(--aura-border)] p-6 hover:border-[var(--aura-purple)]/40 hover:-translate-y-1 transition-all shadow-xs"
              >
                <p className="text-xs font-bold uppercase text-[var(--aura-purple)]">{item.category}</p>
                <h2 className="mt-3 text-xl font-bold">{item.title}</h2>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

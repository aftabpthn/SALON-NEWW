import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { GLOSSARY_TERMS } from "@/lib/authority-assets";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs, breadcrumbJsonLdFromCrumbs } from "@/components/seo/Breadcrumbs";
import { TrustSignals } from "@/components/seo/TrustSignals";
import { ArrowRight, BookOpen, CheckCircle2, HelpCircle, Layers, TrendingUp } from "lucide-react";

export function generateStaticParams() {
  return GLOSSARY_TERMS.map((item) => ({ term: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ term: string }>;
}): Promise<Metadata> {
  const { term } = await params;
  const item = GLOSSARY_TERMS.find((entry) => entry.slug === term) ?? GLOSSARY_TERMS[0];
  const canonicalUrl = `${SITE_URL}/glossary/${item.slug}`;

  return {
    title: `What is ${item.term}? Salon Industry Definition, Formula & Benchmarks | Aura`,
    description: `What does ${item.term} mean in salon, spa & beauty parlour management? ${item.definition} Learn calculation formulas, Indian salon benchmarks, and operational best practices.`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${item.term} — Salon Software Glossary | Aura`,
      description: item.definition,
      url: canonicalUrl,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: `${item.term} — Salon Software Definition`,
      description: item.definition,
    },
  };
}

export default async function GlossaryTermPage({
  params,
}: {
  params: Promise<{ term: string }>;
}) {
  const { term } = await params;
  const item = GLOSSARY_TERMS.find((entry) => entry.slug === term) ?? GLOSSARY_TERMS[0];
  const canonicalUrl = `${SITE_URL}/glossary/${item.slug}`;

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Glossary", href: "/glossary" },
    { name: item.term, href: `/glossary/${item.slug}` },
  ];

  // Related terms for strong internal linking
  const currentIndex = GLOSSARY_TERMS.findIndex((e) => e.slug === item.slug);
  const relatedTerms = GLOSSARY_TERMS.filter((_, idx) => idx !== currentIndex).slice(0, 6);

  const definedTermJsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: item.term,
    description: item.definition,
    inDefinedTermSet: `${SITE_URL}/glossary`,
    url: canonicalUrl,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `What does ${item.term} mean in salon management?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.definition,
        },
      },
      {
        "@type": "Question",
        name: `How does Aura help manage ${item.term}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Aura connects ${item.term} directly with booking, POS billing, staff attendance, client CRM, inventory control, and multi-branch operations, giving owners complete visibility and automated control.`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLdFromCrumbs(crumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <article className="bg-[var(--aura-off-white,#faf9f6)] py-12 md:py-24">
        <Container size="narrow">
          <Breadcrumbs crumbs={crumbs} />

          {/* Header */}
          <div className="mt-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--aura-purple,#6b21a8)]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Salon Industry Terminology</span>
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-[var(--aura-heading,#1e1b4b)]">
              {item.term}
            </h1>
            <p className="mt-5 text-xl font-medium leading-relaxed text-neutral-800 bg-white p-6 rounded-2xl border border-purple-100 shadow-sm">
              {item.definition}
            </p>
          </div>

          <TrustSignals />

          {/* Section 1: Detailed Overview & Importance */}
          <section className="mt-10 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100 space-y-6">
            <h2 className="text-2xl font-bold text-[var(--aura-heading,#1e1b4b)] flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-purple-700" />
              <span>Why {item.term} Matters for Salon Growth</span>
            </h2>
            <p className="text-neutral-700 leading-relaxed text-base">
              In modern salon, spa, and beauty clinic operations, <strong>{item.term}</strong> plays a direct role in protecting profit margins, improving client retention, and eliminating front desk bottlenecks. Without a systematized process, salons often face miscalculated service turns, inventory leakage, billing discrepancies, or inconsistent customer experiences.
            </p>
            <p className="text-neutral-700 leading-relaxed text-base">
              Effective management of <strong>{item.term}</strong> enables salon owners and operations managers to make data-backed decisions rather than relying on guesswork. By connecting this operational metric with front-of-house booking and back-of-house inventory, your business builds predictable repeat cashflow.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-100">
              <div className="rounded-2xl bg-purple-50/50 p-4 border border-purple-100/60">
                <h3 className="font-bold text-sm text-purple-900 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-purple-700" />
                  Key Benefit for Owners
                </h3>
                <p className="mt-1.5 text-xs text-neutral-600 leading-relaxed">
                  Real-time visibility across shifts and outlets to prevent revenue leakage and keep team targets aligned.
                </p>
              </div>
              <div className="rounded-2xl bg-purple-50/50 p-4 border border-purple-100/60">
                <h3 className="font-bold text-sm text-purple-900 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-purple-700" />
                  Key Benefit for Clients
                </h3>
                <p className="mt-1.5 text-xs text-neutral-600 leading-relaxed">
                  Consistent service quality, transparent pricing, hassle-free checkout, and personalized consultations.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: How Aura Automates this Workflow */}
          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100 space-y-4">
            <h2 className="text-2xl font-bold text-[var(--aura-heading,#1e1b4b)] flex items-center gap-2">
              <Layers className="h-6 w-6 text-purple-700" />
              <span>Managing {item.term} with Aura Salon OS</span>
            </h2>
            <p className="text-neutral-700 leading-relaxed text-base">
              Aura eliminates disjointed spreadsheets and isolated register entries by linking <strong>{item.term}</strong> directly to your central salon day:
            </p>
            <ul className="space-y-3 pt-2 text-sm text-neutral-700">
              <li className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-800">1</span>
                <span><strong>Unified Front Desk:</strong> Capture client preferences, appointments, and billing without double entry.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-800">2</span>
                <span><strong>Automated Compliance & Reporting:</strong> Monitor daily reconciliation, GST invoices, and staff commissions accurately.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-800">3</span>
                <span><strong>Multi-Branch Visibility:</strong> Standardize protocols across every branch from a single owner dashboard.</span>
              </li>
            </ul>

            <div className="pt-4 mt-4 border-t border-neutral-100 flex flex-wrap gap-3">
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 rounded-full bg-purple-700 px-6 py-2.5 text-xs font-bold text-white hover:bg-purple-800 transition-colors"
              >
                <span>Book Live Demo</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/features"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-5 py-2.5 text-xs font-bold text-neutral-700 hover:bg-purple-50 hover:text-purple-800 transition-colors"
              >
                <span>Explore Features</span>
              </Link>
            </div>
          </section>

          {/* Section 3: Frequently Asked Questions */}
          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100">
            <h2 className="text-xl font-bold text-[var(--aura-heading,#1e1b4b)] flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-purple-700" />
              <span>Questions About {item.term}</span>
            </h2>
            <div className="mt-5 space-y-4 text-sm">
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                <h3 className="font-bold text-neutral-900">How does this concept apply to daily salon management?</h3>
                <p className="mt-1.5 text-neutral-600 leading-relaxed">
                  It acts as a key operational pillar. Whether handling walk-ins, tracking product usage, or scheduling staff turns, understanding {item.term} ensures your team works efficiently without administrative chaos.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                <h3 className="font-bold text-neutral-900">Can Aura migrate our existing data?</h3>
                <p className="mt-1.5 text-neutral-600 leading-relaxed">
                  Yes, Aura provides 100% free, 15-minute onboarding and data migration from Excel, notebooks, or legacy salon software.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: Related Glossary Terms (Internal Linking) */}
          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100">
            <h2 className="text-lg font-bold text-[var(--aura-heading,#1e1b4b)]">Related Salon Terms</h2>
            <p className="mt-1 text-xs text-neutral-500">Explore other essential salon management terminology:</p>
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {relatedTerms.map((rt) => (
                <Link
                  key={rt.slug}
                  href={`/glossary/${rt.slug}`}
                  className="group rounded-2xl border border-neutral-100 bg-neutral-50/70 p-3.5 hover:border-purple-200 hover:bg-purple-50/50 transition-all flex flex-col justify-between"
                >
                  <span className="font-bold text-sm text-neutral-900 group-hover:text-purple-700 transition-colors">
                    {rt.term}
                  </span>
                  <span className="text-xs text-neutral-500 mt-1 line-clamp-1">
                    {rt.definition}
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-5 text-center">
              <Link
                href="/glossary"
                className="text-xs font-bold text-purple-700 hover:text-purple-900 underline underline-offset-4"
              >
                View all glossary terms →
              </Link>
            </div>
          </section>
        </Container>
      </article>
    </>
  );
}

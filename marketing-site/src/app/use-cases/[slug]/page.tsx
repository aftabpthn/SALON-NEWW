import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { USE_CASES } from "@/lib/authority-assets";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs, breadcrumbJsonLdFromCrumbs } from "@/components/seo/Breadcrumbs";
import { ArrowRight, CheckCircle2, ChevronRight, HelpCircle, Layers, Target, TrendingUp } from "lucide-react";

export function generateStaticParams() {
  return USE_CASES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = USE_CASES.find((entry) => entry.slug === slug);
  const title = item?.title ?? "Salon Use Case";
  const canonicalUrl = `${SITE_URL}/use-cases/${slug}`;

  return {
    title: `How to ${title} — Step-by-Step Operational Playbook & ROI Guide | Aura`,
    description: `Actionable operational playbook on how Indian hair salons, ladies beauty parlours, spas & skin clinics implement ${title.toLowerCase()} with Aura Salon OS. Includes SOP steps, ROI metrics & automated GST/WhatsApp tracking.`,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${title} — Salon Operations Use Case`,
      description: item?.focus,
      url: canonicalUrl,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: title,
      description: item?.focus,
    },
  };
}

export default async function UseCasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = USE_CASES.find((entry) => entry.slug === slug) ?? USE_CASES[0];
  const canonicalUrl = `${SITE_URL}/use-cases/${item.slug}`;

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Use Cases", href: "/use-cases" },
    { name: item.title, href: `/use-cases/${item.slug}` },
  ];

  const relatedCases = USE_CASES.filter((u) => u.slug !== item.slug).slice(0, 4);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `How does Aura help salons solve ${item.title}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Aura establishes a connected operational workflow connecting front desk booking, POS billing, staff rosters, and CRM tracking, allowing salons to measure and improve ${item.title.toLowerCase()} without administrative chaos.`,
        },
      },
      {
        "@type": "Question",
        name: `How quickly can a salon see results with this workflow?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most salons observe measurable improvements within 14 to 30 days of standardizing their front desk routines and enabling automated WhatsApp notifications.",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <article className="bg-[var(--aura-off-white,#faf9f6)] py-12 md:py-24">
        <Container size="narrow">
          <Breadcrumbs crumbs={crumbs} />

          {/* Header */}
          <div className="mt-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--aura-purple,#6b21a8)]">
              <Target className="h-3.5 w-3.5" />
              <span>Operational Solution Guide</span>
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-[var(--aura-heading,#1e1b4b)]">
              {item.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed">
              Discover how modern hair studios, nail bars, and multi-location salon chains implement measurable SOPs and automation to address <strong>{item.title.toLowerCase()}</strong> effectively.
            </p>
          </div>

          {/* Section 1: The Core Operational Problem */}
          <section className="mt-10 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100 space-y-5">
            <h2 className="text-2xl font-bold text-[var(--aura-heading,#1e1b4b)] flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-purple-700" />
              <span>The Salon Challenge</span>
            </h2>
            <p className="text-neutral-700 leading-relaxed text-base">
              Without connected software, salon teams rely on fragmented registers, spreadsheets, or verbal communication. When attempting to resolve <strong>{item.title.toLowerCase()}</strong>, operations frequently break down due to missing client history, inaccurate stylist attribution, or delayed reporting.
            </p>
            <p className="text-neutral-700 leading-relaxed text-base">
              Aura centralizes your entire salon day into one transparent system. By linking appointment scheduling, GST checkout, and team attendance, you eliminate operational bottlenecks and protect your monthly net margins.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-neutral-100">
              <div className="rounded-2xl bg-purple-50/60 p-4 border border-purple-100/60">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-700">Before</span>
                <p className="mt-1 text-xs text-neutral-600 leading-relaxed">
                  Manual guesswork, misplaced receipts, client miscommunication, and lost revenue.
                </p>
              </div>
              <div className="rounded-2xl bg-purple-50/60 p-4 border border-purple-100/60">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-700">Workflow</span>
                <p className="mt-1 text-xs text-neutral-600 leading-relaxed">
                  Standardized digital SOPs executed consistently by receptionists and stylists.
                </p>
              </div>
              <div className="rounded-2xl bg-purple-50/60 p-4 border border-purple-100/60">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-700">After</span>
                <p className="mt-1 text-xs text-neutral-600 leading-relaxed">
                  Predictable rebooking rates, transparent staff trust, and higher client lifetime value.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Step-by-Step Execution Workflow in Aura */}
          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100 space-y-5">
            <h2 className="text-2xl font-bold text-[var(--aura-heading,#1e1b4b)] flex items-center gap-2">
              <Layers className="h-6 w-6 text-purple-700" />
              <span>Recommended 3-Step Execution Plan</span>
            </h2>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-700 text-xs font-bold text-white mt-0.5">1</span>
                <div>
                  <h3 className="font-bold text-sm text-neutral-900">Define the Salon Policy</h3>
                  <p className="mt-0.5 text-xs text-neutral-600 leading-relaxed">
                    Set clear rules in Aura for booking deposits, staff commission slabs, reorder thresholds, or client follow-up intervals.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-700 text-xs font-bold text-white mt-0.5">2</span>
                <div>
                  <h3 className="font-bold text-sm text-neutral-900">Automate Front-of-House Execution</h3>
                  <p className="mt-0.5 text-xs text-neutral-600 leading-relaxed">
                    Let Aura handle WhatsApp appointment reminders, digital consultation notes, and 5-second GST billing automatically.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-700 text-xs font-bold text-white mt-0.5">3</span>
                <div>
                  <h3 className="font-bold text-sm text-neutral-900">Review Weekly Metrics on Owner Dashboard</h3>
                  <p className="mt-0.5 text-xs text-neutral-600 leading-relaxed">
                    Track chair occupancy, repeat client retention, and stock shrinkage in real time to iterate on team goals.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 rounded-full bg-purple-700 px-6 py-2.5 text-xs font-bold text-white hover:bg-purple-800 transition-colors"
              >
                <span>Book Live Demo</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/calculators"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-5 py-2.5 text-xs font-bold text-neutral-700 hover:bg-purple-50 hover:text-purple-700 transition-colors"
              >
                <span>Calculate Your ROI</span>
              </Link>
            </div>
          </section>

          {/* Section 3: Frequently Asked Questions */}
          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100 space-y-4">
            <h2 className="text-xl font-bold text-[var(--aura-heading,#1e1b4b)] flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-purple-700" />
              <span>Questions About this Use Case</span>
            </h2>
            <div className="space-y-3 pt-2 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                <h3 className="font-bold text-neutral-900">Can this workflow be customized per branch?</h3>
                <p className="mt-1 text-neutral-600 leading-relaxed">
                  Yes, Aura allows multi-outlet salon operators to apply central rules or tailor specific workflows per branch location.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                <h3 className="font-bold text-neutral-900">Does staff need extensive training?</h3>
                <p className="mt-1 text-neutral-600 leading-relaxed">
                  No, Aura is designed with an intuitive, 3-click interface that front desk receptionists and stylists learn in under 15 minutes.
                </p>
              </div>
            </div>
          </section>

          {/* Related Use Cases */}
          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100">
            <h2 className="text-lg font-bold text-[var(--aura-heading,#1e1b4b)]">Related Salon Use Cases</h2>
            <p className="mt-1 text-xs text-neutral-500">Explore additional operational playbooks for salon growth:</p>
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {relatedCases.map((rc) => (
                <Link
                  key={rc.slug}
                  href={`/use-cases/${rc.slug}`}
                  className="rounded-2xl border border-neutral-100 bg-neutral-50/70 p-4 hover:border-purple-200 hover:bg-purple-50/50 transition-all flex flex-col justify-between"
                >
                  <span className="font-bold text-xs sm:text-sm text-neutral-900">{rc.title}</span>
                  <span className="text-xs text-purple-700 font-semibold mt-2 flex items-center gap-1">
                    <span>Explore playbook</span>
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-5 text-center">
              <Link
                href="/use-cases"
                className="text-xs font-bold text-purple-700 hover:text-purple-900 underline underline-offset-4"
              >
                Browse all 31 salon use cases & workflows →
              </Link>
            </div>
          </section>
        </Container>
      </article>
    </>
  );
}

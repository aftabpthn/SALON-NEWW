import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { TEMPLATES } from "@/lib/authority-assets";
import { TemplateChecklist } from "../TemplateChecklist";
import { TrustSignals } from "@/components/seo/TrustSignals";
import { Breadcrumbs, breadcrumbJsonLdFromCrumbs } from "@/components/seo/Breadcrumbs";
import { SITE_URL } from "@/lib/site";
import { ArrowRight, CheckCircle2, FileText, HelpCircle, ShieldCheck } from "lucide-react";

export function generateStaticParams() {
  return TEMPLATES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = TEMPLATES.find((entry) => entry.slug === slug) ?? TEMPLATES[0];
  const canonicalUrl = `${SITE_URL}/templates/${item.slug}`;

  return {
    title: `${item.title} — Free Salon SOP & Checklist | Aura`,
    description: `Download and implement the ${item.title.toLowerCase()} for your salon or spa. Free standard operating procedure (SOP), checklist, and operational guide by Aura.`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${item.title} — Free Salon SOP Template`,
      description: `Free printable and digital ${item.title.toLowerCase()} for hair salons, nail studios, and beauty spas.`,
      url: canonicalUrl,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: item.title,
      description: `Free salon SOP template: ${item.title}`,
    },
  };
}

export default async function TemplatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = TEMPLATES.find((entry) => entry.slug === slug) ?? TEMPLATES[0];
  const canonicalUrl = `${SITE_URL}/templates/${item.slug}`;

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Templates", href: "/templates" },
    { name: item.title, href: `/templates/${slug}` },
  ];

  const relatedTemplates = TEMPLATES.filter((entry) => entry.slug !== slug).slice(0, 4);

  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@type": "DigitalDocument",
    name: item.title,
    description: `Standard operating procedure and actionable checklist for ${item.title.toLowerCase()} in modern salon management.`,
    url: canonicalUrl,
    creator: {
      "@type": "Organization",
      name: "Aura Salon CRM/POS",
      url: SITE_URL,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLdFromCrumbs(crumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkJsonLd) }}
      />

      <article className="bg-[var(--aura-off-white,#faf9f6)] py-12 md:py-24">
        <Container size="narrow">
          <Breadcrumbs crumbs={crumbs} />

          {/* Header */}
          <div className="mt-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--aura-purple,#6b21a8)]">
              <FileText className="h-3.5 w-3.5" />
              <span>Category: {item.category} SOP</span>
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-[var(--aura-heading,#1e1b4b)]">
              {item.title}
            </h1>
            <p className="mt-4 text-lg text-neutral-600 leading-relaxed">
              Standard operating procedure (SOP), daily checklist, and team guidelines to maintain consistent quality, accountability, and operational efficiency across all salon chairs and branches.
            </p>
          </div>

          <TrustSignals />

          {/* Interactive Checklist Component */}
          <TemplateChecklist slug={slug} />

          {/* How to Implement Section */}
          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100 space-y-5">
            <h2 className="text-2xl font-bold text-[var(--aura-heading,#1e1b4b)] flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-purple-700" />
              <span>How to Roll Out this SOP in Your Salon</span>
            </h2>
            <p className="text-neutral-700 leading-relaxed text-base">
              Even the best SOP fails if it lives only on a printed paper taped behind the reception desk. To ensure your front desk staff, hair stylists, and estheticians follow the <strong>{item.title}</strong> consistently, integrate it into their daily opening, shift handover, and closing routines.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-neutral-50 border border-neutral-100">
                <CheckCircle2 className="h-5 w-5 text-purple-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-sm text-neutral-900">Define Ownership & Responsibilities</h3>
                  <p className="mt-0.5 text-xs text-neutral-600 leading-relaxed">
                    Assign exact roles responsible for signing off on each checklist item—whether it is the receptionist, shift supervisor, or branch manager.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-neutral-50 border border-neutral-100">
                <CheckCircle2 className="h-5 w-5 text-purple-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-sm text-neutral-900">Weekly Exception Review</h3>
                  <p className="mt-0.5 text-xs text-neutral-600 leading-relaxed">
                    Review discrepancies, missed checklist items, or client feedback every Monday morning to prevent minor issues from compounding into client churn.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-neutral-50 border border-neutral-100">
                <CheckCircle2 className="h-5 w-5 text-purple-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-sm text-neutral-900">Digitize via Aura Operating System</h3>
                  <p className="mt-0.5 text-xs text-neutral-600 leading-relaxed">
                    Replace physical clipboards with Aura’s integrated staff app, digital consultation records, and automated inventory reconciliation.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Related Templates */}
          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100">
            <h2 className="text-xl font-bold text-[var(--aura-heading,#1e1b4b)]">Related Salon Templates</h2>
            <p className="mt-1 text-xs text-neutral-500">Explore additional free salon operational SOPs:</p>
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {relatedTemplates.map((entry) => (
                <Link
                  key={entry.slug}
                  href={`/templates/${entry.slug}`}
                  className="rounded-2xl border border-neutral-100 bg-neutral-50/70 p-4 hover:border-purple-200 hover:bg-purple-50/50 transition-all flex flex-col justify-between"
                >
                  <span className="font-bold text-sm text-neutral-900">{entry.title}</span>
                  <span className="text-xs text-purple-700 font-semibold mt-2 flex items-center gap-1">
                    <span>View SOP</span>
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-5 text-center">
              <Link
                href="/templates"
                className="text-xs font-bold text-purple-700 hover:text-purple-900 underline underline-offset-4"
              >
                Browse all salon templates & checklists →
              </Link>
            </div>
          </section>
        </Container>
      </article>
    </>
  );
}

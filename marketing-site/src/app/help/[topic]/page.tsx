import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { HELP_TOPICS } from "@/lib/authority-assets";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs, breadcrumbJsonLdFromCrumbs } from "@/components/seo/Breadcrumbs";
import { ArrowRight, BookOpen, CheckCircle2, HelpCircle, ShieldAlert, Wrench } from "lucide-react";

export function generateStaticParams() {
  return HELP_TOPICS.map((item) => ({ topic: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topic: string }>;
}): Promise<Metadata> {
  const { topic } = await params;
  const item = HELP_TOPICS.find((entry) => entry.slug === topic);
  const rawTitle = item?.title ?? "Help Guide";
  const cleanTitle = rawTitle.replace(/\s+Setup$/i, "");
  const canonicalUrl = `${SITE_URL}/help/${topic}`;

  return {
    title: `How to Configure ${cleanTitle} — Setup Guide & Admin SOP | Aura Help Center`,
    description: `Step-by-step setup procedure, admin permissions, configuration best practices, and troubleshooting for ${rawTitle.toLowerCase()} in Aura Salon CRM/POS India.`,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${cleanTitle} Setup Guide — Aura Salon OS Help Center`,
      description: `Learn how to configure ${rawTitle.toLowerCase()} in Aura Salon CRM/POS.`,
      url: canonicalUrl,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: `${cleanTitle} Setup Guide — Aura Help Center`,
      description: `Step-by-step setup guide for ${rawTitle.toLowerCase()} in Aura.`,
    },
  };
}

export default async function HelpTopicPage({
  params,
}: {
  params: Promise<{ topic: string }>;
}) {
  const { topic } = await params;
  const item = HELP_TOPICS.find((entry) => entry.slug === topic) ?? HELP_TOPICS[0];
  const canonicalUrl = `${SITE_URL}/help/${item.slug}`;

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Help Center", href: "/help" },
    { name: item.title, href: `/help/${item.slug}` },
  ];

  const currentIndex = HELP_TOPICS.findIndex((h) => h.slug === item.slug);
  const relatedTopics = HELP_TOPICS.filter((_, idx) => idx !== currentIndex).slice(0, 5);

  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to configure ${item.title} in Aura Salon OS`,
    description: `Complete step-by-step procedure to set up, test, and roll out ${item.title.toLowerCase()} for your salon operations.`,
    totalTime: "PT10M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Access the Module",
        text: `Log into Aura Salon CRM/POS as an authorized Owner or Manager and navigate to the ${item.title} section in your Settings dashboard.`,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Define Salon Policy & Business Rules",
        text: "Input your branch rules, staff commission tiers, tax categories, or client notification intervals according to your salon standard operating procedures.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Run a Test Transaction",
        text: "Perform a simulated appointment, trial checkout bill, or stock movement to verify that data flows correctly across the register and reports.",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Train Front Desk & Deploy",
        text: "Publish the settings to your reception tablets and mobile staff apps, ensuring front-of-house consistency.",
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Who has permission to change settings for ${item.title}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: "By default, only Salon Owners and Branch Administrators hold permission to edit core operational configurations. Receptionists and Stylists hold read-only or transactional access.",
        },
      },
      {
        "@type": "Question",
        name: `Does this setup update across multiple salon branches automatically?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, you can choose to apply changes centrally across all salon branches or customize rules per location based on local tax, pricing, or staffing needs.",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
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
              <Wrench className="h-3.5 w-3.5" />
              <span>Aura Configuration Guide</span>
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-[var(--aura-heading,#1e1b4b)]">
              {item.title} Setup Guide
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed">
              Learn how to properly configure, test, and manage <strong>{item.title.toLowerCase()}</strong> across your salon or spa branches. Follow this official SOP to maintain accurate records, eliminate billing discrepancies, and ensure smooth daily operations.
            </p>
          </div>

          {/* Pre-requisite Callout */}
          <div className="mt-8 rounded-2xl bg-purple-50/70 border border-purple-200/60 p-5 flex items-start gap-3.5">
            <BookOpen className="h-5 w-5 text-purple-700 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-purple-950">
              <span className="font-bold">Required Access Level:</span> Salon Owner or Branch Operations Manager credentials are required to modify configuration parameters. Stylists and receptionists cannot alter master settings.
            </div>
          </div>

          {/* Step-by-Step Procedure */}
          <section className="mt-10 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100 space-y-6">
            <h2 className="text-2xl font-bold text-[var(--aura-heading,#1e1b4b)]">
              Step-by-Step Implementation Procedure
            </h2>

            <ol className="space-y-5 text-sm text-neutral-700">
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-700 text-xs font-bold text-white mt-0.5">
                  1
                </span>
                <div>
                  <h3 className="font-bold text-neutral-900 text-base">Navigate to Operational Settings</h3>
                  <p className="mt-1 text-neutral-600 leading-relaxed">
                    Open your Aura dashboard on web or desktop POS. In the left navigation rail, open <strong>Settings & Policies</strong> and select <strong>{item.title}</strong>. Ensure you have selected the appropriate branch if you manage a multi-outlet chain.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-700 text-xs font-bold text-white mt-0.5">
                  2
                </span>
                <div>
                  <h3 className="font-bold text-neutral-900 text-base">Set Business Rules & Parameters</h3>
                  <p className="mt-1 text-neutral-600 leading-relaxed">
                    Configure your salon’s specific parameters—including timing intervals, tax splits (5% or 18% GST), notification templates, or staff attribution rules. Avoid leaving optional fallback fields blank to prevent front desk errors.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-700 text-xs font-bold text-white mt-0.5">
                  3
                </span>
                <div>
                  <h3 className="font-bold text-neutral-900 text-base">Perform Verification Test</h3>
                  <p className="mt-1 text-neutral-600 leading-relaxed">
                    Execute a simulated booking or mock invoice in training mode to confirm that tax calculation, staff turn allocation, and customer WhatsApp alerts fire as expected.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-700 text-xs font-bold text-white mt-0.5">
                  4
                </span>
                <div>
                  <h3 className="font-bold text-neutral-900 text-base">Train Front Desk & Roll Out</h3>
                  <p className="mt-1 text-neutral-600 leading-relaxed">
                    Brief your front desk staff and managers on any updated SOPs. Changes sync instantly across all branch devices and mobile apps.
                  </p>
                </div>
              </li>
            </ol>
          </section>

          {/* Operational Checklist */}
          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100 space-y-4">
            <h2 className="text-xl font-bold text-[var(--aura-heading,#1e1b4b)] flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-purple-700" />
              <span>Verification Checklist Before Launch</span>
            </h2>
            <div className="space-y-2.5 pt-2 text-xs sm:text-sm text-neutral-600">
              <label className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50 border border-neutral-100">
                <input type="checkbox" defaultChecked className="h-4 w-4 accent-purple-700" />
                <span>All authorized staff profiles hold correct role permissions</span>
              </label>
              <label className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50 border border-neutral-100">
                <input type="checkbox" defaultChecked className="h-4 w-4 accent-purple-700" />
                <span>Branch-specific tax codes (GSTIN/SAC) and currencies are validated</span>
              </label>
              <label className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50 border border-neutral-100">
                <input type="checkbox" defaultChecked className="h-4 w-4 accent-purple-700" />
                <span>Daily closing reconciliation reflects the updated configuration</span>
              </label>
            </div>
          </section>

          {/* Troubleshooting FAQs */}
          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100 space-y-4">
            <h2 className="text-xl font-bold text-[var(--aura-heading,#1e1b4b)] flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-purple-700" />
              <span>Frequently Asked Setup Questions</span>
            </h2>
            <div className="space-y-3 pt-2 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                <h3 className="font-bold text-neutral-900">What if I make a mistake in my configuration?</h3>
                <p className="mt-1 text-neutral-600 leading-relaxed">
                  Aura maintains an immutable audit trail of all settings modifications. You can review timestamped changes and restore previous settings with a single click.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                <h3 className="font-bold text-neutral-900">Can Aura support team assist with initial setup?</h3>
                <p className="mt-1 text-neutral-600 leading-relaxed">
                  Yes, our dedicated onboarding specialists provide complimentary 1-on-1 walkthroughs and data migration assistance for every salon partner.
                </p>
              </div>
            </div>
          </section>

          {/* Related Help Documentation */}
          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100">
            <h2 className="text-lg font-bold text-[var(--aura-heading,#1e1b4b)]">Related Help Guides</h2>
            <p className="mt-1 text-xs text-neutral-500">Explore additional step-by-step setup documentation:</p>
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {relatedTopics.map((rt) => (
                <Link
                  key={rt.slug}
                  href={`/help/${rt.slug}`}
                  className="rounded-2xl border border-neutral-100 bg-neutral-50/70 p-3.5 hover:border-purple-200 hover:bg-purple-50/50 transition-all flex items-center justify-between"
                >
                  <span className="font-bold text-xs sm:text-sm text-neutral-900 hover:text-purple-700">
                    {rt.title}
                  </span>
                  <ArrowRight className="h-4 w-4 text-purple-600 shrink-0" />
                </Link>
              ))}
            </div>
            <div className="mt-5 text-center">
              <Link
                href="/help"
                className="text-xs font-bold text-purple-700 hover:text-purple-900 underline underline-offset-4"
              >
                Browse all 40 help topics in Help Center →
              </Link>
            </div>
          </section>
        </Container>
      </article>
    </>
  );
}

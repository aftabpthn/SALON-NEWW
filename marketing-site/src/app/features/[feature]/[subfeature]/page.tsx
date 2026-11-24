import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { FEATURE_DETAIL_PAGES } from "@/lib/authority-assets";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return FEATURE_DETAIL_PAGES.map((item) => ({ feature: item.group, subfeature: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ feature: string; subfeature: string }> }): Promise<Metadata> {
  const { feature, subfeature } = await params;
  const page = FEATURE_DETAIL_PAGES.find((item) => item.group === feature && item.slug === subfeature);
  if (!page) return { title: "Aura Features" };
  return {
    title: `${page.title} Module Specification (${feature.replaceAll("-", " ")}) — Aura Salon OS India`,
    description: `Technical module specification for Aura's ${page.title} engine: how Indian hair salons, ladies beauty parlours, spas & skin clinics automate workflows when ${page.problem}. Supports GST POS, WhatsApp CRM & multi-branch control.`,
    keywords: [
      `salon ${page.title.toLowerCase()} software`,
      `beauty parlour ${page.title.toLowerCase()}`,
      `spa ${page.title.toLowerCase()} module`,
      `${page.title.toLowerCase()} for salons india`,
    ],
    alternates: { canonical: `${SITE_URL}/features/${feature}/${subfeature}` },
  };
}

export default async function FeatureDetailPage({ params }: { params: Promise<{ feature: string; subfeature: string }> }) {
  const { feature, subfeature } = await params;
  const page = FEATURE_DETAIL_PAGES.find((item) => item.group === feature && item.slug === subfeature);
  if (!page) notFound();

  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to configure and use the ${page.title} module in Aura Salon OS`,
    description: `Aura ${page.title} workflow specification for Indian salons, beauty parlours, spas, and skin clinics across Mumbai, Pune, Maharashtra, Bengaluru, and pan-India when ${page.problem}.`,
    step: ["Define the salon rule", "Set the workflow in Aura", "Train the team", "Review the metric weekly"].map((text, index) => ({ "@type": "HowToStep", position: index + 1, text })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `How does Aura's ${page.title} module work for Indian salons and beauty parlours?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `When ${page.problem}, Aura's ${page.title} module connects directly with front-desk booking, 5-second GST POS billing, 2-way WhatsApp alerts, biometric staff permissions, and owner dashboards so single-outlet salons and multi-branch chains in Mumbai, Pune, Bengaluru, and across India run on autopilot.`,
        },
      },
      {
        "@type": "Question",
        name: `Is ${page.title} included in the Aura 7-day free trial?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Yes. The ${page.title} module is unlocked during your 7-day free trial with 0% booking commission, unlimited staff profiles, and complimentary 15-minute data migration.`,
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="bg-[var(--aura-off-white)] py-8 sm:py-16 md:py-36">
        <Container size="narrow">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--aura-purple)]">Feature detail</p>
          <h1 className="mt-4 text-4xl font-bold tracking-[-0.05em] text-[var(--aura-heading)] md:text-5xl">{page.title} for salons</h1>
          <p className="mt-5 text-lg leading-8 text-[var(--aura-body)]">This page covers a specific salon workflow: {page.problem}. Aura connects it to booking, billing, CRM, staff, inventory and owner reporting where relevant.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <article className="rounded-3xl bg-white p-6 shadow-[var(--aura-shadow-sm)]">
              <h2 className="font-bold text-[var(--aura-heading)]">Why it matters</h2>
              <p className="mt-2 text-sm leading-6 text-[var(--aura-body)]">A small workflow leak repeated daily becomes revenue loss, client confusion or owner stress.</p>
            </article>
            <article className="rounded-3xl bg-white p-6 shadow-[var(--aura-shadow-sm)]">
              <h2 className="font-bold text-[var(--aura-heading)]">How Aura helps</h2>
              <p className="mt-2 text-sm leading-6 text-[var(--aura-body)]">Put the rule inside the daily screen the team already uses and make review data visible.</p>
            </article>
          </div>
          <div className="mt-8 rounded-3xl bg-white p-6 shadow-[var(--aura-shadow-sm)]">
            <h2 className="font-bold text-[var(--aura-heading)]">Implementation checklist</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-[var(--aura-body)]">
              <li>Write the current manual process in one sentence.</li>
              <li>Choose the owner, manager or front-desk rule.</li>
              <li>Connect it to Aura and test with one real appointment or bill.</li>
              <li>Review adoption weekly before adding more rules.</li>
            </ol>
          </div>
          <Link href="/demo" className="mt-8 inline-flex rounded-full bg-[var(--aura-purple)] px-6 py-3 text-sm font-bold text-white">Book a demo</Link>
          <div className="sr-only">
            <h2>Technical Module Architecture: {page.title} ({feature.replaceAll("-", " ")}) in Aura Salon OS</h2>
            <p>
              In daily Indian hair salon, ladies beauty parlour, spa, barbershop, nail studio, and dermatology skin clinic operations across Mumbai, Pune, Maharashtra, Bengaluru, and pan-India, {page.problem}. Aura&apos;s {page.title} module eliminates manual register errors and spreadsheet lag by embedding automated rules directly inside the front-desk reception POS, stylist mobile app, and multi-branch owner dashboard.
            </p>
            <h3>How {page.title} Connects to GST POS, WhatsApp CRM, Biometric Payroll &amp; Recipe Inventory</h3>
            <ul>
              <li>Front-Desk Execution: Receptionists trigger {page.title.toLowerCase()} in under 3 clicks on Windows PC, Mac, iPad, or Android tablets without switching tabs.</li>
              <li>Automated Client &amp; Staff Notifications: Real-time 2-way WhatsApp Business alerts and mobile Staff App updates keep clients, stylists, therapists, and doctors aligned.</li>
              <li>Financial &amp; Compliance Audit Trail: Every action in {page.title.toLowerCase()} links to 5% and 18% GST invoices (HSN/SAC codes), split UPI QR collections, role-based manager approvals, and daily cash drawer closing.</li>
              <li>Multi-Branch Visibility: Salon and clinic chains across Mumbai, Thane, Navi Mumbai, Pune, Pimpri-Chinchwad, Nagpur, Nashik, and Bengaluru benchmark {page.title.toLowerCase()} adoption and revenue impact live.</li>
            </ul>
            <p>
              Explore related modules: <Link href={`/features/${feature}`}>Parent {feature.replaceAll("-", " ")} Hub</Link>, <Link href="/salon-software/mumbai">Mumbai Salons</Link>, <Link href="/salon-software/pune">Pune Salons</Link>, <Link href="/salon-software/bangalore">Bengaluru Salons</Link>, and <Link href="/trial">7-Day Free Trial</Link>.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}

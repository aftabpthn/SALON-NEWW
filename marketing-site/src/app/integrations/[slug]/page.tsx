import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { INTEGRATIONS } from "@/lib/authority-assets";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs, breadcrumbJsonLdFromCrumbs } from "@/components/seo/Breadcrumbs";
import { ArrowRight, CheckCircle2, ChevronRight, HelpCircle, Layers, ShieldCheck, Zap } from "lucide-react";

export function generateStaticParams() {
  return INTEGRATIONS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = INTEGRATIONS.find((entry) => entry.slug === slug);
  const name = item?.name ?? "Integration";
  const canonicalUrl = `${SITE_URL}/integrations/${slug}`;

  return {
    title: `${name} Integration for Salons & Spas — Aura CRM/POS`,
    description: `Connect Aura Salon OS with ${name}. Automated data sync, appointment management, payment reconciliation, and marketing workflows.`,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${name} Salon Software Integration — Aura`,
      description: `Seamlessly connect ${name} with your salon billing, booking, and CRM operations.`,
      url: canonicalUrl,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: `${name} Integration for Salons`,
      description: `Connect ${name} with Aura Salon CRM/POS.`,
    },
  };
}

export default async function IntegrationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = INTEGRATIONS.find((entry) => entry.slug === slug) ?? INTEGRATIONS[0];
  const canonicalUrl = `${SITE_URL}/integrations/${item.slug}`;

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Integrations", href: "/integrations" },
    { name: item.name, href: `/integrations/${item.slug}` },
  ];

  const relatedIntegrations = INTEGRATIONS.filter((i) => i.slug !== item.slug).slice(0, 4);

  const softwareApplicationJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `Aura ${item.name} Integration`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Cloud, Android, iOS",
    description: `Bi-directional salon workflow integration connecting Aura Salon CRM/POS with ${item.name}.`,
    url: canonicalUrl,
    provider: {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationJsonLd) }}
      />

      <article className="bg-[var(--aura-off-white,#faf9f6)] py-12 md:py-24">
        <Container size="narrow">
          <Breadcrumbs crumbs={crumbs} />

          {/* Header */}
          <div className="mt-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--aura-purple,#6b21a8)]">
              <Zap className="h-3.5 w-3.5" />
              <span>Status: {item.status.replace("-", " ")}</span>
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-[var(--aura-heading,#1e1b4b)]">
              {item.name} Integration for Salons
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed">
              Connect <strong>{item.name}</strong> with your Aura Salon CRM/POS system to streamline front desk operations, eliminate double entry, automate client notifications, and reconcile transaction data in real time.
            </p>
          </div>

          {/* Section 1: Integration Capabilities */}
          <section className="mt-10 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100 space-y-5">
            <h2 className="text-2xl font-bold text-[var(--aura-heading,#1e1b4b)] flex items-center gap-2">
              <Layers className="h-6 w-6 text-purple-700" />
              <span>How {item.name} Works with Aura</span>
            </h2>
            <p className="text-neutral-700 leading-relaxed text-base">
              Aura provides direct, bi-directional connectivity designed specifically for the daily cadence of busy hair salons, beauty parlours, nail bars, and aesthetic clinics. When connected with <strong>{item.name}</strong>, your front desk and management teams spend less time switching between disparate tools.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-neutral-50 border border-neutral-100">
                <CheckCircle2 className="h-5 w-5 text-purple-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-sm text-neutral-900">Real-Time Data Synchronization</h3>
                  <p className="mt-0.5 text-xs text-neutral-600 leading-relaxed">
                    Customer contact details, scheduled appointments, payment records, and service notes sync instantaneously without manual re-entry.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-neutral-50 border border-neutral-100">
                <CheckCircle2 className="h-5 w-5 text-purple-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-sm text-neutral-900">Zero Technical Maintenance</h3>
                  <p className="mt-0.5 text-xs text-neutral-600 leading-relaxed">
                    Cloud-native architecture ensures API connections remain reliable with automatic version updates and robust webhook handling.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-neutral-50 border border-neutral-100">
                <CheckCircle2 className="h-5 w-5 text-purple-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-sm text-neutral-900">Granular Role Permissions</h3>
                  <p className="mt-0.5 text-xs text-neutral-600 leading-relaxed">
                    Control which branch locations and staff members can access integrated workflows to maintain financial integrity.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Setup Procedure */}
          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100 space-y-4">
            <h2 className="text-xl font-bold text-[var(--aura-heading,#1e1b4b)] flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-purple-700" />
              <span>Quick 3-Step Setup Guide</span>
            </h2>
            <ol className="space-y-3 pt-2 text-sm text-neutral-700">
              <li className="flex items-start gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-800">1</span>
                <span>Open your Aura Settings and select <strong>Integrations &gt; {item.name}</strong>.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-800">2</span>
                <span>Authenticate your account or input your API credentials securely via encrypted TLS.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-800">3</span>
                <span>Execute a live test trigger to verify that data maps correctly to your salon records.</span>
              </li>
            </ol>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 rounded-full bg-purple-700 px-6 py-2.5 text-xs font-bold text-white hover:bg-purple-800 transition-colors"
              >
                <span>Request Setup Assistance</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-5 py-2.5 text-xs font-bold text-neutral-700 hover:bg-purple-50 hover:text-purple-700 transition-colors"
              >
                <span>Talk to Solutions Architect</span>
              </Link>
            </div>
          </section>

          {/* Related Integrations */}
          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100">
            <h2 className="text-lg font-bold text-[var(--aura-heading,#1e1b4b)]">Other Supported Integrations</h2>
            <p className="mt-1 text-xs text-neutral-500">Connect additional business applications to your salon OS:</p>
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {relatedIntegrations.map((ri) => (
                <Link
                  key={ri.slug}
                  href={`/integrations/${ri.slug}`}
                  className="rounded-2xl border border-neutral-100 bg-neutral-50/70 p-3.5 hover:border-purple-200 hover:bg-purple-50/50 transition-all flex items-center justify-between"
                >
                  <span className="font-bold text-xs sm:text-sm text-neutral-900">{ri.name}</span>
                  <span className="text-[11px] font-semibold text-purple-700 capitalize">{ri.status.replace("-", " ")}</span>
                </Link>
              ))}
            </div>
            <div className="mt-5 text-center">
              <Link
                href="/integrations"
                className="text-xs font-bold text-purple-700 hover:text-purple-900 underline underline-offset-4"
              >
                Browse all 16 supported salon integrations →
              </Link>
            </div>
          </section>
        </Container>
      </article>
    </>
  );
}

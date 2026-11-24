import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { COMPARISON_PAGES } from "@/lib/seo-enhancements";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs, breadcrumbJsonLdFromCrumbs } from "@/components/seo/Breadcrumbs";
import { ArrowRight, CheckCircle2, HelpCircle, Layers, ShieldCheck, Zap } from "lucide-react";

export function generateStaticParams() {
  return COMPARISON_PAGES.map((item) => ({ competitor: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ competitor: string }>;
}): Promise<Metadata> {
  const { competitor } = await params;
  const item = COMPARISON_PAGES.find((entry) => entry.slug === competitor);
  const name = item?.name ?? "Conventional Salon Software";
  const canonicalUrl = `${SITE_URL}/compare/${competitor}`;

  return {
    title: `Best ${name} Alternative in India (2026) — Aura vs ${name} Salon & Spa POS Comparison`,
    description: `Compare Aura Salon OS vs ${name} for Indian hair salons, ladies beauty parlours, spas & skin clinics in Mumbai, Pune, Maharashtra, Bengaluru & pan-India. 0% booking commission, 5-second GST POS billing, 2-way WhatsApp CRM & free 15-minute migration.`,
    keywords: [
      `${name.toLowerCase()} alternative`,
      `${name.toLowerCase()} alternative india`,
      `aura vs ${name.toLowerCase()}`,
      `${name.toLowerCase()} pricing vs aura`,
      `best salon software vs ${name.toLowerCase()}`,
      `switch from ${name.toLowerCase()} to aura`,
    ],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `Aura vs ${name} — Best ${name} Alternative for Indian Salons, Spas & Clinics`,
      description: `See why salon and beauty parlour owners in Mumbai, Pune, Bengaluru & across India switch from ${name} to Aura Salon OS.`,
      url: canonicalUrl,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: `Aura vs ${name} — Salon Software Comparison India`,
      description: `Compare 0% commission booking, GST POS billing, WhatsApp CRM & staff payroll: Aura vs ${name}.`,
    },
  };
}

export default async function CompetitorComparePage({
  params,
}: {
  params: Promise<{ competitor: string }>;
}) {
  const { competitor } = await params;
  const item = COMPARISON_PAGES.find((entry) => entry.slug === competitor);
  if (!item) notFound();

  const canonicalUrl = `${SITE_URL}/compare/${item.slug}`;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Compare", href: "/compare" },
    { name: `Aura vs ${item.name}`, href: `/compare/${item.slug}` },
  ];

  const otherComparisons = COMPARISON_PAGES.filter((c) => c.slug !== item.slug);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Why is Aura considered the best ${item.name} alternative for Indian salons, beauty parlours, and spas?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Aura Salon OS is engineered specifically for Indian operational realities across Mumbai, Pune, Maharashtra, Bengaluru, and pan-India. Unlike ${item.name}, Aura combines 0% booking commissions, 5-second Indian GST billing (5% and 18% slabs with HSN/SAC codes), split UPI QR payments, 2-way WhatsApp Business automation, biometric fingerprint attendance, and gram-level recipe inventory in one platform.`,
        },
      },
      {
        "@type": "Question",
        name: `Can we migrate our client database, packages, and inventory from ${item.name} to Aura?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Yes. Aura's onboarding engineers provide 100% free data migration from ${item.name}, Excel, or legacy POS systems within 15 minutes, preserving client visit histories, active prepaid memberships, wallet balances, and stock ledgers without downtime.`,
        },
      },
      {
        "@type": "Question",
        name: `What devices and POS hardware work when switching from ${item.name} to Aura?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: "Aura runs seamlessly on your existing Windows PCs, Macs, iPads, Android tablets, and iOS/Android smartphones, and supports 58mm/80mm thermal receipt printers, USB/wireless barcode scanners, biometric attendance hardware, and Tally Prime GST export.",
        },
      },
    ],
  };

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `Aura Salon OS — ${item.name} Alternative India`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Windows, macOS, Web, Android, iOS, iPadOS",
    url: canonicalUrl,
    description: `Side-by-side comparison of Aura Salon CRM/POS vs ${item.name} for Indian salons, beauty parlours, spas, and skin clinics.`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLdFromCrumbs(crumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <article className="bg-[var(--aura-off-white,#faf9f6)] py-12 md:py-24">
        <Container size="narrow">
          <Breadcrumbs crumbs={crumbs} />

          <div className="mt-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--aura-purple,#6b21a8)]">
              <Zap className="h-3.5 w-3.5" />
              <span>2026 Indian Salon Software Comparison</span>
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl text-[var(--aura-heading,#1e1b4b)]">
              Aura vs {item.name}: The #1 {item.name} Alternative in India
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed">
              Evaluating <strong>{item.name}</strong> for your hair salon, ladies beauty parlour, spa, barbershop, nail studio, or dermatology skin clinic? Discover why growth-focused owners in <strong>Mumbai, Pune, Maharashtra, Bengaluru</strong>, and across India switch to <strong>Aura Salon OS</strong> for 5-second GST POS billing, 0% commission online booking, automated WhatsApp retention, and gram-level backbar inventory control.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/trial"
                className="inline-flex items-center gap-2 rounded-full bg-purple-700 px-7 py-3.5 text-sm font-bold text-white hover:bg-purple-800 transition-colors"
              >
                <span>Start Free 7-Day Trial</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-6 py-3.5 text-sm font-bold text-neutral-800 hover:border-purple-400 transition-colors"
              >
                <span>Book 1-on-1 Migration Demo</span>
              </Link>
            </div>
          </div>

          <section className="mt-10 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100 space-y-5">
            <h2 className="text-2xl font-bold text-[var(--aura-heading,#1e1b4b)] flex items-center gap-2">
              <Layers className="h-6 w-6 text-purple-700" />
              <span>Why Indian Salons & Beauty Parlours Switch from {item.name} to Aura</span>
            </h2>
            <p className="text-neutral-700 leading-relaxed text-base">
              Many international or legacy tools like <strong>{item.name}</strong> either charge hefty per-booking marketplace commissions, lack native Indian GST tax splits (5% and 18% with HSN/SAC codes), or require expensive add-ons for WhatsApp alerts, biometric staff attendance, and multi-branch recipe costing.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-3">
              <div className="rounded-2xl bg-purple-50/60 p-5 border border-purple-100/70">
                <h3 className="font-bold text-sm text-purple-950 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-purple-700 shrink-0" />
                  <span>0% Commission Direct Bookings</span>
                </h3>
                <p className="mt-1.5 text-xs text-neutral-600 leading-relaxed">
                  Keep 100% of your revenue from Instagram, Google Business Profile, WhatsApp, and web booking links without paying 15%–25% aggregator cuts.
                </p>
              </div>
              <div className="rounded-2xl bg-purple-50/60 p-5 border border-purple-100/70">
                <h3 className="font-bold text-sm text-purple-950 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-purple-700 shrink-0" />
                  <span>5-Second Indian GST & Split UPI POS</span>
                </h3>
                <p className="mt-1.5 text-xs text-neutral-600 leading-relaxed">
                  Built-in CGST/SGST/IGST billing, split payments across GPay/PhonePe/Paytm/Cards/Cash/Packages, 58mm & 80mm thermal receipt printing, and Tally Prime export.
                </p>
              </div>
              <div className="rounded-2xl bg-purple-50/60 p-5 border border-purple-100/70">
                <h3 className="font-bold text-sm text-purple-950 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-purple-700 shrink-0" />
                  <span>Biometric Payroll & Stylist App</span>
                </h3>
                <p className="mt-1.5 text-xs text-neutral-600 leading-relaxed">
                  Connect fingerprint/face attendance with multi-tier service & retail commission slabs, tip registers, and live stylist mobile dashboards.
                </p>
              </div>
              <div className="rounded-2xl bg-purple-50/60 p-5 border border-purple-100/70">
                <h3 className="font-bold text-sm text-purple-950 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-purple-700 shrink-0" />
                  <span>Clinical EMR & Gram-Level Recipes</span>
                </h3>
                <p className="mt-1.5 text-xs text-neutral-600 leading-relaxed">
                  Auto-deduct hair color and chemical usage in grams per service, and maintain digital consent forms and before/after treatment records for aesthetic clinics.
                </p>
              </div>
            </div>
          </section>

          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100 space-y-4">
            <h2 className="text-xl font-bold text-[var(--aura-heading,#1e1b4b)] flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-purple-700" />
              <span>15-Minute Free Migration from {item.name}</span>
            </h2>
            <ol className="space-y-3 pt-2 text-sm text-neutral-700">
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-700 text-xs font-bold text-white">1</span>
                <span><strong>Export Your Records:</strong> Share your existing client list, service menu, package balances, and product stock from {item.name} or Excel.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-700 text-xs font-bold text-white">2</span>
                <span><strong>Automated Import & GST Mapping:</strong> Our specialists map your tax slabs, staff commission tiers, and branch permissions at zero cost.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-700 text-xs font-bold text-white">3</span>
                <span><strong>Go Live Across PC, Tablet & Mobile:</strong> Your front desk and stylists start billing and booking on Windows, Mac, iPad, Android, or iOS immediately.</span>
              </li>
            </ol>
          </section>

          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100 space-y-4">
            <h2 className="text-xl font-bold text-[var(--aura-heading,#1e1b4b)] flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-purple-700" />
              <span>Frequently Asked Questions: Aura vs {item.name}</span>
            </h2>
            <div className="space-y-3 pt-2 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                <h3 className="font-bold text-neutral-900">How does Aura pricing compare to {item.name} in India?</h3>
                <p className="mt-1 text-neutral-600 leading-relaxed">
                  Aura offers transparent INR pricing built for Indian salons, beauty parlours, spas, and multi-branch chains—with 0% booking commissions, unlimited staff logins, and a 7-day free trial without a credit card.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                <h3 className="font-bold text-neutral-900">Do we lose any client package or membership history when switching from {item.name}?</h3>
                <p className="mt-1 text-neutral-600 leading-relaxed">
                  No. Every client&apos;s remaining package sessions, wallet credit, loyalty points, allergies, and past service formulas are imported intact into Aura Client 360.
                </p>
              </div>
            </div>
          </section>

          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100">
            <h2 className="text-lg font-bold text-[var(--aura-heading,#1e1b4b)]">Compare Aura with Other Salon Software</h2>
            <p className="mt-1 text-xs text-neutral-500">Explore side-by-side comparisons across all major salon, spa, and clinic platforms:</p>
            <div className="mt-4 grid sm:grid-cols-2 md:grid-cols-3 gap-2.5">
              {otherComparisons.map((comp) => (
                <Link
                  key={comp.slug}
                  href={`/compare/${comp.slug}`}
                  className="rounded-2xl border border-neutral-100 bg-neutral-50/70 p-3 hover:border-purple-200 hover:bg-purple-50/50 transition-all flex items-center justify-between text-xs font-bold text-neutral-800"
                >
                  <span>Aura vs {comp.name}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        </Container>
      </article>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CITY_PAGES } from "@/lib/seo-enhancements";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs, breadcrumbJsonLdFromCrumbs } from "@/components/seo/Breadcrumbs";
import { ArrowRight, Building2, CheckCircle2, Clock, HelpCircle, MapPin, Receipt, Users, Zap } from "lucide-react";

export function generateStaticParams() {
  return CITY_PAGES.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const data = CITY_PAGES.find((item) => item.slug === city);
  if (!data) return { title: "Salon Software in India" };
  const canonicalUrl = `${SITE_URL}/salon-software/${data.slug}`;

  return {
    title: `Salon Software in ${data.name} — CRM, POS, Booking & GST Billing | Aura`,
    description: `Aura helps salons and spas in ${data.name} streamline online booking, 5-second GST billing, staff commissions, recipe inventory, and automated WhatsApp CRM.`,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `Best Salon Software in ${data.name} — Aura CRM/POS`,
      description: `Complete salon management operating system for ${data.name} salons.`,
      url: canonicalUrl,
      type: "website",
    },
    twitter: {
      card: "summary",
      title: `Salon Software in ${data.name} | Aura`,
      description: `Manage booking, GST billing and staff for ${data.name} salons.`,
    },
  };
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const data = CITY_PAGES.find((item) => item.slug === city) ?? CITY_PAGES[0];
  const canonicalUrl = `${SITE_URL}/salon-software/${data.slug}`;

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Salon Software", href: "/salon-software" },
    { name: data.name, href: `/salon-software/${data.slug}` },
  ];

  // Pick 6 other cities for regional internal cross-linking
  const currentIndex = CITY_PAGES.findIndex((c) => c.slug === data.slug);
  const nearbyCities = CITY_PAGES.filter((_, idx) => idx !== currentIndex).slice(0, 8);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Does Aura support salons and spas in ${data.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Yes. Aura provides comprehensive salon booking, GST-ready POS billing, client 360 CRM, staff payroll, and inventory control specifically optimized for Indian salons in ${data.name}.`,
        },
      },
      {
        "@type": "Question",
        name: `Can ${data.name} salons handle split UPI and GST payments?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Aura supports 5% and 18% GST calculation, SAC codes, and instant split checkout across UPI (GPay, PhonePe, Paytm), cash, cards, and client packages.",
        },
      },
      {
        "@type": "Question",
        name: `Does Aura charge per-booking commissions in ${data.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Unlike aggregators who take a 15% to 25% cut per appointment, Aura charges zero booking commissions, allowing salon owners to keep 100% of their client revenue.",
        },
      },
    ],
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Salon Software in ${data.name}`,
    areaServed: {
      "@type": "City",
      name: data.name,
    },
    provider: {
      "@type": "Organization",
      name: "Aura Salon CRM/POS",
      url: SITE_URL,
    },
    serviceType: "Salon POS, CRM and Appointment Booking Software",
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <article className="bg-[linear-gradient(135deg,#FFFDFB_0%,#F8F4FF_48%,#ECE4FF_100%)] py-12 md:py-24">
        <Container size="narrow">
          <Breadcrumbs crumbs={crumbs} />

          {/* Header */}
          <div className="mt-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--aura-purple,#6b21a8)]">
              <MapPin className="h-3.5 w-3.5" />
              <span>Location: {data.name}, India</span>
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl text-[var(--aura-heading,#1e1b4b)] leading-tight">
              Salon Software in {data.name}
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-neutral-700">
              Run seamless online appointments, 5-second GST billing, transparent stylist commissions, and recipe-level stock control from one connected system built specifically for beauty studios, premium hair salons, and spas in <strong>{data.name}</strong>.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/demo"
                className="rounded-full bg-purple-700 px-7 py-3.5 text-sm font-bold text-white hover:bg-purple-800 shadow-md shadow-purple-700/20 transition-all"
              >
                Schedule Free Live Demo
              </Link>
              <Link
                href="/best-salon-software-in-india"
                className="rounded-full border border-purple-200 bg-white/90 px-6 py-3.5 text-sm font-bold text-neutral-800 hover:border-purple-400 transition-all"
              >
                Explore Why Aura Ranks #1
              </Link>
            </div>
          </div>

          {/* 3 Core Operational Pillars */}
          <section className="mt-12 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-white/90 p-5 shadow-sm border border-purple-100/60">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 mb-3">
                <Clock className="h-5 w-5" />
              </div>
              <h2 className="font-bold text-base text-neutral-900">Weekend Rush Control</h2>
              <p className="mt-2 text-xs text-neutral-600 leading-relaxed">
                Seamlessly manage walk-ins and booked chairs side-by-side to eliminate front desk chaos during peak {data.name} footfall hours.
              </p>
            </div>

            <div className="rounded-3xl bg-white/90 p-5 shadow-sm border border-purple-100/60">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 mb-3">
                <Receipt className="h-5 w-5" />
              </div>
              <h2 className="font-bold text-base text-neutral-900">100% Indian GST & UPI</h2>
              <p className="mt-2 text-xs text-neutral-600 leading-relaxed">
                Generate compliant tax invoices with SAC codes, accept QR UPI split payments, and send paperless WhatsApp receipts.
              </p>
            </div>

            <div className="rounded-3xl bg-white/90 p-5 shadow-sm border border-purple-100/60">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 mb-3">
                <Users className="h-5 w-5" />
              </div>
              <h2 className="font-bold text-base text-neutral-900">Stylist Transparency</h2>
              <p className="mt-2 text-xs text-neutral-600 leading-relaxed">
                Give your stylists live visibility into their daily turn, client tips, and commissions on their phone, ending month-end disputes.
              </p>
            </div>
          </section>

          {/* Detailed Local Overview */}
          <section className="mt-10 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100 space-y-4">
            <h2 className="text-2xl font-bold text-[var(--aura-heading,#1e1b4b)]">
              Tailored for Modern Salons in {data.name}
            </h2>
            <p className="text-neutral-700 leading-relaxed text-sm sm:text-base">
              Operating a profitable salon in {data.name} requires keeping client no-shows low, controlling product shrinkage in the back bar, and maintaining high rebooking rates. With Aura, your front desk receptionist, service specialists, and central management work from the same live data.
            </p>
            <p className="text-neutral-700 leading-relaxed text-sm sm:text-base">
              Whether you operate a boutique single-outlet salon or expand into a multi-branch franchise chain across {data.name}, Aura gives owners instant visibility into gross collections, chair utilization rates, and customer lifetime value.
            </p>

            <div className="pt-4 border-t border-neutral-100 grid sm:grid-cols-2 gap-3 text-xs text-neutral-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Zero commission on direct bookings</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Automated 2-way WhatsApp reminders</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Recipe-level consumption tracking in grams</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Free 15-minute onboarding & data import</span>
              </div>
            </div>
          </section>

          {/* Local FAQ */}
          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100">
            <h2 className="text-xl font-bold text-[var(--aura-heading,#1e1b4b)] flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-purple-700" />
              <span>Questions from {data.name} Salon Owners</span>
            </h2>
            <div className="mt-5 space-y-4 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                <h3 className="font-bold text-neutral-900">How long does setup take for a salon in {data.name}?</h3>
                <p className="mt-1 text-neutral-600 leading-relaxed">
                  Your salon can be completely operational on Aura within 15 minutes. Our onboarding specialists migrate your existing client database, service price list, and inventory without any downtime.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                <h3 className="font-bold text-neutral-900">Does Aura support multi-location salons?</h3>
                <p className="mt-1 text-neutral-600 leading-relaxed">
                  Yes, Aura is specifically architected for multi-branch salon owners. You can monitor branch revenues, transfer stock between outlets, and share client profiles across all your branches seamlessly.
                </p>
              </div>
            </div>
          </section>

          {/* Nearby / Regional Cities Directory (Internal Link Equity) */}
          <section className="mt-8 rounded-3xl bg-white p-7 sm:p-9 shadow-sm border border-neutral-100">
            <h2 className="text-lg font-bold text-[var(--aura-heading,#1e1b4b)]">Other Supported Indian Cities</h2>
            <p className="mt-1 text-xs text-neutral-500">Explore Aura salon operating systems across other regional hubs:</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {nearbyCities.map((nc) => (
                <Link
                  key={nc.slug}
                  href={`/salon-software/${nc.slug}`}
                  className="rounded-full border border-neutral-200 bg-neutral-50/70 px-3.5 py-1.5 text-xs font-semibold text-neutral-700 hover:border-purple-300 hover:bg-purple-50 hover:text-purple-700 transition-all"
                >
                  📍 {nc.name} Salons
                </Link>
              ))}
            </div>
            <div className="mt-5 text-center">
              <Link
                href="/salon-software"
                className="text-xs font-bold text-purple-700 hover:text-purple-900 underline underline-offset-4"
              >
                View all 86 Indian cities directory →
              </Link>
            </div>
          </section>
        </Container>
      </article>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CITY_PAGES, getCitySeoDetails } from "@/lib/seo-enhancements";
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
  const details = getCitySeoDetails(data.slug, data.name);
  const canonicalUrl = `${SITE_URL}/salon-software/${data.slug}`;
  const isIndia = details.country === "India";

  return {
    title: isIndia
      ? `Best Salon, Spa, Beauty Parlour & Clinic Software in ${data.name} (${details.stateOrRegion}) — GST POS, CRM & Booking | Aura`
      : `Best Salon, Spa & Medspa Software in ${data.name} (${details.country}) — POS, CRM & Booking | Aura`,
    description: isIndia
      ? `Aura helps hair salons, ladies beauty parlours, spas, barbershops, nail studios & skin clinics across ${data.name} (${details.neighborhoods}) run 5-second GST POS billing, 0% commission online booking, 2-way WhatsApp CRM, biometric staff payroll & recipe inventory.`
      : `Aura helps salons, spas, barbershops, nail studios & aesthetic clinics across ${data.name} (${details.neighborhoods}) automate online booking, ${details.taxSystem}, ${details.paymentModes}, staff commissions & inventory.`,
    keywords: [
      `salon software in ${data.name.toLowerCase()}`,
      `beauty parlour software ${data.name.toLowerCase()}`,
      `spa management software ${data.name.toLowerCase()}`,
      `skin clinic software ${data.name.toLowerCase()}`,
      `salon pos billing software ${data.name.toLowerCase()}`,
      `ladies beauty parlour billing app ${data.name.toLowerCase()}`,
      `best salon crm in ${data.name.toLowerCase()}`,
    ],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `Best Salon, Spa & Beauty Parlour Software in ${data.name} — Aura CRM/POS`,
      description: `Complete salon, beauty parlour, spa & skin clinic operating system for ${data.name} (${details.neighborhoods}).`,
      url: canonicalUrl,
      type: "website",
    },
    twitter: {
      card: "summary",
      title: `Salon, Spa & Beauty Parlour Software in ${data.name} | Aura`,
      description: `Manage online booking, POS billing, WhatsApp CRM and staff commissions in ${data.name}.`,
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
  const details = getCitySeoDetails(data.slug, data.name);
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
        name: `Does Aura support hair salons, beauty parlours, spas, and skin clinics in ${data.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Yes. Aura provides comprehensive salon appointment booking, ${details.taxSystem} POS billing, client 360 CRM, biometric staff payroll, and gram-level recipe inventory for beauty businesses across ${data.name} (${details.neighborhoods}).`,
        },
      },
      {
        "@type": "Question",
        name: `Which payment modes and tax invoices are supported for ${data.name} salons?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Aura supports ${details.taxSystem} and instant split checkout across ${details.paymentModes}, plus paperless WhatsApp invoices and 58mm/80mm thermal receipt printing.`,
        },
      },
      {
        "@type": "Question",
        name: `Does Aura charge per-booking commissions in ${data.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Unlike marketplace aggregators that take a 15% to 25% cut per appointment, Aura charges 0% booking commission so salon and parlour owners keep 100% of their client revenue.",
        },
      },
    ],
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Salon, Spa, Beauty Parlour & Skin Clinic Software in ${data.name}`,
    areaServed: {
      "@type": "City",
      name: data.name,
      containedInPlace: {
        "@type": "Country",
        name: details.country,
      },
    },
    provider: {
      "@type": "Organization",
      name: "Aura Salon CRM/POS",
      url: SITE_URL,
    },
    serviceType: "Salon POS, Beauty Parlour Billing, Spa CRM, Skin Clinic EMR & Appointment Booking Software",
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

          <div className="sr-only">
            <h2>Salon, Ladies Beauty Parlour, Spa, Barbershop, Nail Studio &amp; Dermatology Skin Clinic Software in {data.name} ({details.stateOrRegion}, {details.country})</h2>
            <p>
              Aura Salon OS supports beauty and wellness businesses across {data.name}, covering key commercial neighborhoods and high-street corridors including {details.neighborhoods}. Built for single-outlet studios and multi-branch salon chains, Aura delivers {details.taxSystem}, instant checkout via {details.paymentModes} in {details.currency}, 0% commission online booking, 2-way WhatsApp Business CRM, biometric staff attendance, 58mm/80mm thermal receipt printing, USB/wireless barcode scanning, clinical dermatology EMR consent forms, and gram-level recipe inventory control.
            </p>
            <p>
              Top regional hubs: <Link href="/salon-software/mumbai">Salon Software Mumbai</Link>, <Link href="/salon-software/pune">Salon Software Pune</Link>, <Link href="/salon-software/bangalore">Salon Software Bengaluru</Link>, <Link href="/salon-software/maharashtra">Salon Software Maharashtra</Link>, <Link href="/salon-software/thane">Salon Software Thane</Link>, <Link href="/salon-software/navi-mumbai">Salon Software Navi Mumbai</Link>, <Link href="/salon-software/pimpri-chinchwad">Salon Software Pimpri-Chinchwad</Link>, <Link href="/beauty-parlour-software">Beauty Parlour Billing Software</Link>, <Link href="/dermatology-clinic-software">Dermatology Clinic EMR Software</Link>, and <Link href="/trial">Free 7-Day Trial</Link>.
            </p>
          </div>
        </Container>
      </article>
    </>
  );
}

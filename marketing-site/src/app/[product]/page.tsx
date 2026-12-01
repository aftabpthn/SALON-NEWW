import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { CORE_PRODUCT_PAGES } from "@/lib/authority-assets";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return CORE_PRODUCT_PAGES.map((item) => ({ product: item.slug }));
}

const PRODUCT_KEYWORD_MAP: Record<string, string[]> = {
  "salon-pos-software": ["salon pos software", "salon pos systems", "hair salon pos software", "beauty salon pos software", "best salon pos software"],
  "salon-crm-software": ["salon crm software", "crm system for beauty salon", "salon client management app", "beauty salon crm software"],
  "salon-booking-software": ["salon booking software", "best salon booking software", "salon reservation software", "salon booking platform", "online salon booking software"],
  "salon-management-software": ["salon management software", "salon management app", "salon management system", "online salon management system", "salon management program"],
  "beauty-salon-software": ["beauty salon software", "beauty salon appointment software", "beauty salon management software", "beauty salon booking app", "beauty salon scheduling software"],
  "spa-management-software": ["spa management software india", "salon and spa software", "salon spa software", "software for spas", "spa online booking system", "day spa software"],
  "barber-shop-software": ["barber shop software", "men salon software india", "grooming studio booking software", "barber appointment app"],
  "salon-chain-software": ["salon chain software", "multi branch salon software", "centralized salon pos india", "salon chain management system"],
  "salon-franchise-software": ["salon franchise software", "franchise salon management system", "multi outlet salon billing"],
  "hair-salon-software": ["hair salon software", "hair salon scheduling software", "hair salon appointment software", "hairdressing salon software", "hair salon booking app", "hair salon management software"],
  "nail-salon-software": ["nail salon software", "nail salon management software", "nail salon scheduling software", "nail salon booking software", "nail salon appointment app", "nail salon pos"],
  "skin-clinic-software": ["skin clinic management software", "skin clinic software india", "dermatology appointment software", "aesthetic clinic software"],
  "bridal-salon-software": ["bridal salon software", "bridal makeup booking software", "bridal package management system"],
  "salon-inventory-software": ["salon inventory software", "salon stock tracking software", "salon recipe inventory system"],
  "beauty-parlour-software": ["beauty parlour software", "beauty parlour management software", "beauty parlour booking app", "parlour booking app", "online parlour booking app"],
  "ladies-beauty-parlour-software": ["ladies beauty parlour software", "beauty parlour appointment app", "beauty parlor management system"],
  "dermatology-clinic-software": ["dermatology clinic emr software", "dermatologist clinic software india", "skin care clinic crm"],
  "aesthetic-clinic-emr-software": ["aesthetic clinic emr software", "medspa software india", "cosmetology clinic management software"],
};

export async function generateMetadata({ params }: { params: Promise<{ product: string }> }): Promise<Metadata> {
  const { product } = await params;
  const page = CORE_PRODUCT_PAGES.find((item) => item.slug === product);
  if (!page) return { title: "Aura Salon CRM/POS" };
  const cleanTitle = page.title.replace(/&/g, "and");
  const title = `Best ${cleanTitle} in India (2027)`.slice(0, 58);
  const description = `Best ${cleanTitle} in India. 5-sec GST billing, 0% commission booking and WhatsApp CRM in Mumbai, Pune and India.`;
  const mappedKeywords = PRODUCT_KEYWORD_MAP[page.slug] ?? [page.title.toLowerCase()];
  return {
    title,
    description: description.slice(0, 145),
    keywords: [
      ...mappedKeywords,
      `${page.title.toLowerCase()} india`,
      `${page.title.toLowerCase()} price in india`,
    ],
    alternates: { canonical: `${SITE_URL}/${page.slug}` },
    openGraph: {
      title,
      description: description.slice(0, 155),
      url: `${SITE_URL}/${page.slug}`,
      type: "website",
    },
  };
}

export default async function CoreProductPage({ params }: { params: Promise<{ product: string }> }) {
  const { product } = await params;
  const page = CORE_PRODUCT_PAGES.find((item) => item.slug === product);
  if (!page) notFound();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Why is Aura rated the best ${page.title} in India?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${page.title} by Aura is purpose-built for ${page.audience} across Mumbai, Pune, Maharashtra, Bengaluru, and pan-India. It combines 5-second GST invoicing (5%/18% SAC codes), split UPI QR checkout, 0% commission online booking, automated 2-way WhatsApp CRM, biometric staff payroll, and gram-level recipe inventory.`,
        },
      },
      {
        "@type": "Question",
        name: `What hardware and devices work with Aura ${page.title}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: "Aura works on Windows PC, Mac, iPad, Android tablets, and iOS/Android mobile apps, and integrates with 58mm/80mm thermal receipt printers, USB/wireless barcode scanners, biometric fingerprint attendance devices, Razorpay/UPI QR, and Tally Prime GST export.",
        },
      },
      {
        "@type": "Question",
        name: `How quickly can we migrate from Excel, Zenoti, Dingg, Fresha, or Invoay to Aura?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: "Aura provides 100% free data migration of your client database, service price menu, prepaid packages, and product inventory with a 15-minute live onboarding setup.",
        },
      },
    ],
  };

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `Aura ${page.title} India`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Windows, macOS, Web, Android, iOS, iPadOS",
    url: `${SITE_URL}/${page.slug}`,
    description: `${page.angle} Built for ${page.audience} in Mumbai, Pune, Maharashtra, Bengaluru and across India.`,
    areaServed: ["IN", "Maharashtra", "Mumbai", "Pune", "Bengaluru"],
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: "0",
      description: "Free 7-day full-feature trial with 0% booking commission and free data migration",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="bg-[radial-gradient(circle_at_top_left,#f3e8ff,transparent_32%),var(--aura-off-white)] py-8 sm:py-16 md:py-36">
        <Container>
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--aura-purple)]">Commercial product page</p>
            <h1 className="mt-4 text-4xl font-bold tracking-[-0.05em] text-[var(--aura-heading)] md:text-6xl">{page.title} for modern salons</h1>
            <p className="mt-6 text-lg leading-8 text-[var(--aura-body)]">{page.angle} Built for {page.audience}, Aura keeps the work connected from appointment to invoice to follow-up.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/demo" className="rounded-full bg-[var(--aura-purple)] px-6 py-3 text-sm font-bold text-white">Book a demo</Link>
              <Link href="/features" className="rounded-full border border-[var(--aura-border)] bg-white px-6 py-3 text-sm font-bold text-[var(--aura-heading)]">See features</Link>
            </div>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {["Operate", "Measure", "Grow"].map((item) => (
              <article key={item} className="rounded-[2rem] bg-white p-7 shadow-[var(--aura-shadow-sm)]">
                <h2 className="text-xl font-bold text-[var(--aura-heading)]">{item}</h2>
                <p className="mt-3 text-sm leading-6 text-[var(--aura-body)]">Use one connected workflow for booking, billing, client memory, staff accountability and branch-level owner visibility.</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-white py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-[-0.04em] text-[var(--aura-heading)]">What this replaces</h2>
              <p className="mt-4 leading-7 text-[var(--aura-body)]">Aura reduces dependence on separate registers, Excel sheets, manual WhatsApp follow-ups and end-of-day guesswork. The goal is not only software adoption; it is repeatable salon operating discipline.</p>
            </div>
            <div className="rounded-[2rem] bg-[var(--aura-off-white)] p-7">
              <h2 className="text-xl font-bold text-[var(--aura-heading)]">Related workflows</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {["/features/appointments", "/features/billing", "/features/client-crm", "/features/staff-management", "/features/inventory", "/resources"].map((href) => (
                  <Link key={href} href={href} className="rounded-full border border-[var(--aura-border)] bg-white px-4 py-2 text-xs font-bold text-[var(--aura-heading)]">{href.split("/").pop()?.replaceAll("-", " ")}</Link>
                ))}
              </div>
            </div>
          </div>
          <div className="sr-only">
            <h2>{page.title} Buyer Guide for Indian Salons, Beauty Parlours, Spas &amp; Clinics (Mumbai, Pune, Maharashtra &amp; Bengaluru)</h2>
            <p>
              Aura {page.title} is purpose-built for {page.audience} across Mumbai (Bandra, Andheri, Juhu, Powai, Dadar, Thane, Navi Mumbai), Pune (Koregaon Park, Kalyani Nagar, Baner, Wakad, Viman Nagar, Kothrud, Pimpri-Chinchwad), Maharashtra (Nagpur, Nashik, Chhatrapati Sambhajinagar, Kolhapur, Solapur, Satara), Bengaluru (Indiranagar, Koramangala, Jayanagar, Whitefield, HSR Layout), and pan-India. {page.angle}
            </p>
            <h3>Core Capabilities &amp; Hardware Integrations Included in {page.title}</h3>
            <ul>
              <li>5-Second Indian GST POS Billing: CGST, SGST, and IGST tax slabs (5% and 18%) with HSN/SAC codes, split checkout across UPI QR (GPay, PhonePe, Paytm, Razorpay), debit/credit cards, cash, loyalty wallets, and prepaid packages, plus 58mm and 80mm thermal receipt printer support and Tally Prime accounting export.</li>
              <li>0% Commission Online Booking &amp; 2-Way WhatsApp Business Automation: Direct booking links for Instagram, Google Business Profile, and WhatsApp with automated appointment confirmations, 24-hour reminders, no-show deposit protection, birthday vouchers, and inactive client win-back campaigns.</li>
              <li>Biometric Staff Attendance, Shift Rosters &amp; Multi-Tier Commission Payroll: Fingerprint and facial recognition attendance integration, daily stylist turn queues, tip tracking, target incentives, and mobile Staff App transparency.</li>
              <li>Gram-Level Recipe Inventory &amp; Dermatology/Aesthetic Clinic EMR: Automatic product deduction in grams or milliliters per service, USB/wireless barcode scanner support, batch expiry alerts, vendor purchase orders, digital patient consent forms, before-and-after photo charting, and laser session package tracking.</li>
              <li>Cross-Platform Compatibility &amp; 15-Minute Free Migration: Runs on Windows PC, macOS, iPad, Android tablets, and iOS/Android mobile apps with offline-resilient cloud sync and 100% free data migration from Excel, Zenoti, Fresha, Dingg, Invoay, Zylu, or MioSalon.</li>
            </ul>
            <h3>Explore Commercial Salon, Parlour, Spa &amp; Clinic Software Categories</h3>
            <ul>
              {CORE_PRODUCT_PAGES.map((item) => (
                <li key={item.slug}>
                  <Link href={`/${item.slug}`}>{item.title} India</Link>
                </li>
              ))}
              <li><Link href="/salon-software/mumbai">Salon &amp; Beauty Parlour Software in Mumbai</Link></li>
              <li><Link href="/salon-software/pune">Salon &amp; Beauty Parlour Software in Pune</Link></li>
              <li><Link href="/salon-software/bangalore">Salon &amp; Beauty Parlour Software in Bengaluru</Link></li>
              <li><Link href="/salon-software/maharashtra">Salon &amp; Beauty Parlour Software in Maharashtra</Link></li>
              <li><Link href="/trial">Start Free 7-Day Salon Software Trial</Link></li>
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}

import { Metadata } from "next";
import Link from "next/link";
import { ComparePageClient } from "./ComparePageClient";
import { breadcrumbJsonLd } from "@/lib/seo";
import { COMPARISON_PAGES } from "@/lib/seo-enhancements";

export const metadata: Metadata = {
  title: "Why Aura — Best Zenoti, Fresha, Dingg, Invoay & Zylu Alternative in India (2026 Comparison)",
  description:
    "Compare Aura Salon OS against Zenoti, Fresha, Dingg, Invoay, Zylu, MioSalon, Vagaro, Tally & Excel for Indian salons, beauty parlours, spas & skin clinics. 0% booking commissions, 5-second GST POS & 2-way WhatsApp CRM.",
  alternates: {
    canonical: "https://aurashinecrm.com/compare",
  },
  openGraph: {
    title: "Why Aura — Modern Salon OS vs Conventional Salon Software in India",
    description:
      "All-in-one salon, beauty parlour, spa & skin clinic management with 0% commissions, automated WhatsApp CRM, and transparent stylist commissions.",
    url: "https://aurashinecrm.com/compare",
    type: "website",
  },
};

export default function ComparePage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Why Aura (Compare)", url: "/compare" },
  ]);

  return (
    <>
      <ComparePageClient />
      <nav className="sr-only" aria-label="Salon Software Competitor Comparisons">
        <h2>Compare Aura Salon OS with Alternatives in India</h2>
        <ul>
          {COMPARISON_PAGES.map((comp) => (
            <li key={comp.slug}>
              <Link href={`/compare/${comp.slug}`}>Aura vs {comp.name} Alternative in India</Link>
            </li>
          ))}
        </ul>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
    </>
  );
}

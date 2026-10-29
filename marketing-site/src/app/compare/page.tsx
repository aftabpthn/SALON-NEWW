import { Metadata } from "next";
import { ComparePageClient } from "./ComparePageClient";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Why Aura — Modern Salon OS vs Conventional Salon Software",
  description:
    "See how Aura streamlines operations, saves 2.5+ hours daily, eliminates booking commissions, and simplifies GST billing compared to conventional salon tools and spreadsheets.",
  alternates: {
    canonical: "https://aurashinecrm.com/compare",
  },
  openGraph: {
    title: "Why Aura — Modern Salon OS vs Conventional Salon Software",
    description:
      "All-in-one salon management with 0% commissions, automated WhatsApp CRM, and transparent stylist commissions.",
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
    </>
  );
}

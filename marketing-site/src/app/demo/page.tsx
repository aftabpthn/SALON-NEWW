import type { Metadata } from "next";
import { breadcrumbJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import DemoPageClient from "./DemoPageClient";

export const metadata: Metadata = {
  title: "Book a Free 1-on-1 Live Demo — Aura Salon, Spa & Beauty Parlour Software India",
  description:
    "Schedule a personalized 15-minute live walkthrough of Aura Salon OS with our Indian salon specialists. See 5-second GST POS billing, 2-way WhatsApp booking, biometric staff payroll & recipe inventory in action.",
  alternates: {
    canonical: `${SITE_URL}/demo`,
  },
  openGraph: {
    title: "Book a Free 1-on-1 Live Demo — Aura Salon, Spa & Clinic Software",
    description:
      "Personalized live demo of Aura Salon CRM/POS for salon, spa, beauty parlour and clinic owners across Mumbai, Pune, Bengaluru & pan-India.",
    url: `${SITE_URL}/demo`,
    type: "website",
  },
};

export default function DemoPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Book a Demo", url: "/demo" },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <DemoPageClient />
    </>
  );
}

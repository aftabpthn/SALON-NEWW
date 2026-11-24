import type { Metadata } from "next";
import { breadcrumbJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import DemoPageClient from "./DemoPageClient";

export const metadata: Metadata = {
  title: "Book a Free 1-on-1 Live Salon Demo",
  description:
    "Schedule a 15-minute live demo of Aura Salon OS: 5-sec GST POS billing, WhatsApp booking, biometric staff payroll and recipe inventory in action.",
  alternates: {
    canonical: `${SITE_URL}/demo`,
  },
  openGraph: {
    title: "Book a Free 1-on-1 Live Salon Demo",
    description:
      "Personalized live demo of Aura Salon CRM/POS for salon, spa and clinic owners across Mumbai, Pune, Bengaluru and India.",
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

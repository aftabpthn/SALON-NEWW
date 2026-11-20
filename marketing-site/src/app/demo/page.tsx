import type { Metadata } from "next";
import { PAGE_SEO, breadcrumbJsonLd } from "@/lib/seo";
import DemoPageClient from "./DemoPageClient";

export const metadata: Metadata = {
  title: "Start Free 7-Day Trial — Aura Salon & Spa POS Software",
  description:
    "Enjoy 7 days of full access to Aura Salon OS. Unlimited staff, GST billing, online booking & WhatsApp CRM. No credit card required.",
};

export default function DemoPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Free Trial", url: "/demo" },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <DemoPageClient />
    </>
  );
}

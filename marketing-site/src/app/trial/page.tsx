import type { Metadata } from "next";
import Link from "next/link";
import TrialSignupWizard from "@/components/trial/TrialSignupWizard";
import { breadcrumbJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Start Free 7-Day Trial — Aura Salon, Beauty Parlour & Spa POS Software",
  description:
    "Enjoy 7 days of full instant access to Aura Salon OS. Unlimited staff, 5-second GST POS billing, 0% commission online booking & WhatsApp CRM for Indian salons. No credit card required.",
  alternates: {
    canonical: `${SITE_URL}/trial`,
  },
  openGraph: {
    title: "Start Free 7-Day Trial — Aura Salon, Beauty Parlour & Spa POS Software",
    description:
      "Instant 7-day self-serve trial of Aura Salon CRM/POS. No credit card required, 100% free data migration.",
    url: `${SITE_URL}/trial`,
    type: "website",
  },
};

export default function TrialPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Start Free Trial", url: "/trial" },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <TrialSignupWizard />
      <div className="sr-only">
        <Link href="/signup">Direct Salon OS Account Sign Up</Link>
      </div>
    </>
  );
}

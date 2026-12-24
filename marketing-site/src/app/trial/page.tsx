import type { Metadata } from "next";
import Link from "next/link";
import TrialSignupWizard from "@/components/trial/TrialSignupWizard";
import { breadcrumbJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Start Free 7-Day Salon POS Trial",
  description:
    "Start your free 7-day trial of Aura Salon OS. Unlimited staff, 5-sec GST billing, 0% commission booking & WhatsApp CRM. No credit card required.",
  alternates: {
    canonical: `${SITE_URL}/trial`,
  },
  openGraph: {
    title: "Start Free 7-Day Salon POS Trial",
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
        <Link href="/embed-button">Embed Free Trial Button on your website</Link>
        <Link href="/trial/embed">Embeddable Trial Signup Widget</Link>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import TrialSignupWizard from "@/components/trial/TrialSignupWizard";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sign Up for Free 7-Day Trial — Aura Salon OS",
  description:
    "Join 15,000+ salons. Start your free 7-day trial of Aura with instant setup, 5-sec GST billing, WhatsApp CRM and no credit card required.",
  alternates: {
    canonical: `${SITE_URL}/signup`,
  },
};

export default function SignupPage() {
  return <TrialSignupWizard />;
}

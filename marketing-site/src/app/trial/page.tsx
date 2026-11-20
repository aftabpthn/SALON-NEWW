import type { Metadata } from "next";
import TrialSignupWizard from "@/components/trial/TrialSignupWizard";

export const metadata: Metadata = {
  title: "Start Free 7-Day Trial — Aura Salon & Spa POS Software",
  description:
    "Enjoy 7 days of full access to Aura Salon OS. Unlimited staff, GST billing, online booking & WhatsApp CRM. No credit card required.",
};

export default function TrialPage() {
  return <TrialSignupWizard />;
}

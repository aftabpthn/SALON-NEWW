import type { Metadata } from "next";
import TrialSignupWizard from "@/components/trial/TrialSignupWizard";

export const metadata: Metadata = {
  title: "Sign Up for Free 7-Day Trial — Aura Salon Operating System",
  description:
    "Join 15,000+ salons. Start your free 7-day trial with instant setup, automated credentials, and no obligations.",
};

export default function SignupPage() {
  return <TrialSignupWizard />;
}

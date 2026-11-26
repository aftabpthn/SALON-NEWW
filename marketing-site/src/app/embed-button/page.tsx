import type { Metadata } from "next";
import { EmbedButtonGenerator } from "@/components/tools/EmbedButtonGenerator";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Trial Button Embed Generator — Aura Salon OS",
  description:
    "Generate ready-to-paste button codes to embed Aura 7-day, 15-day, or 30-day salon CRM trial signups into any website, blog, or landing page.",
  alternates: {
    canonical: `${SITE_URL}/embed-button`,
  },
};

export default function EmbedButtonPage() {
  return <EmbedButtonGenerator />;
}

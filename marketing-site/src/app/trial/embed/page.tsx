import type { Metadata } from "next";
import { EmbedButtonGenerator } from "@/components/tools/EmbedButtonGenerator";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Embed Trial Button — Aura Salon OS",
  description: "Copy and customize Aura Salon OS trial signup buttons for your website.",
  alternates: {
    canonical: `${SITE_URL}/trial/embed`,
  },
};

export default function TrialEmbedPage() {
  return <EmbedButtonGenerator />;
}

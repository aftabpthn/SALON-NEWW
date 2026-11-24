import type { Metadata } from "next";
import { breadcrumbJsonLdFromCrumbs } from "@/components/seo/Breadcrumbs";
import { SITE_URL } from "@/lib/site";
import { SolutionsHubClient } from "./SolutionsHubClient";

export const metadata: Metadata = {
  title: "Salon Solutions & Operating Systems",
  description:
    "Purpose-built salon management workflows for hair salons, barber shops, nail bars, spas, medspa clinics & studios. Explore all 35+ salon solutions in India.",
  alternates: { canonical: `${SITE_URL}/solutions` },
};

export default function SolutionsHubPage() {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Solutions", href: "/solutions" },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLdFromCrumbs(crumbs)) }} />
      <SolutionsHubClient />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { PAGE_SEO, breadcrumbJsonLd } from "@/lib/seo";
import { FEATURE_DETAIL_PAGES } from "@/lib/authority-assets";
import { Container } from "@/components/ui/Container";
import FeaturesPageClient from "./FeaturesPageClient";

export const metadata: Metadata = PAGE_SEO["/features"];

export default function FeaturesPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Features", url: "/features" },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <FeaturesPageClient />
      
      {/* Search Engine Crawlable Feature Directory */}
      <section className="bg-white py-12 border-t border-neutral-100">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-xl font-bold text-neutral-900">In-Depth Feature Guides & Workflows</h2>
            <p className="mt-1 text-xs text-neutral-500">
              Explore detailed documentation and practical workflows for every salon operational module:
            </p>
          </div>
          <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {FEATURE_DETAIL_PAGES.map((item) => (
              <Link
                key={`${item.group}-${item.slug}`}
                href={`/features/${item.group}/${item.slug}`}
                className="rounded-2xl border border-neutral-100 bg-neutral-50/80 p-3 hover:border-purple-200 hover:bg-purple-50/50 transition-colors"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 block mb-0.5">
                  {item.group}
                </span>
                <span className="text-xs font-semibold text-neutral-800 hover:text-purple-700 line-clamp-1">
                  {item.title}
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

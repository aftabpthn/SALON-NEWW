import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { RESOURCE_HUBS } from "@/lib/authority-assets";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs, breadcrumbJsonLdFromCrumbs } from "@/components/seo/Breadcrumbs";
import { ArrowRight, BookOpen, Compass, Sparkles } from "lucide-react";

export function generateStaticParams() {
  return RESOURCE_HUBS.map((item) => ({ topic: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topic: string }>;
}): Promise<Metadata> {
  const { topic } = await params;
  const hub = RESOURCE_HUBS.find((item) => item.slug === topic) ?? RESOURCE_HUBS[0];
  const canonicalUrl = `${SITE_URL}/resources/${hub.slug}`;
  const title = `${hub.title} — Salon Resource Hub`;
  const description = `Curated guides, SOP templates and playbooks for ${hub.title.toLowerCase()}. Master ${hub.focus} to scale your salon with Aura.`;

  return {
    title,
    description: description.slice(0, 155),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description: description.slice(0, 155),
      url: canonicalUrl,
      type: "website",
    },
    twitter: {
      card: "summary",
      title,
      description: description.slice(0, 155),
    },
  };
}

export default async function ResourceTopicPage({
  params,
}: {
  params: Promise<{ topic: string }>;
}) {
  const { topic } = await params;
  const hub = RESOURCE_HUBS.find((item) => item.slug === topic) ?? RESOURCE_HUBS[0];
  const canonicalUrl = `${SITE_URL}/resources/${hub.slug}`;

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Resources", href: "/resources" },
    { name: hub.title, href: `/resources/${hub.slug}` },
  ];

  const posts = BLOG_POSTS.filter((post) =>
    `${post.title} ${post.category} ${post.excerpt}`.toLowerCase().includes(topic)
  ).slice(0, 12);

  // Fallback to latest posts if filter yields few results
  const displayPosts = posts.length >= 3 ? posts : BLOG_POSTS.slice(0, 6);

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: hub.title,
    description: hub.focus,
    url: canonicalUrl,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: displayPosts.map((post, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLdFromCrumbs(crumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      <article className="bg-white py-12 md:py-24">
        <Container>
          <Breadcrumbs crumbs={crumbs} />

          {/* Header */}
          <div className="mt-6 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--aura-purple,#6b21a8)]">
              <Compass className="h-3.5 w-3.5" />
              <span>Operational Resource Hub</span>
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl text-[var(--aura-heading,#1e1b4b)]">
              {hub.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-neutral-600">
              {hub.focus}. This knowledge center connects actionable operational guides, industry checklists, and software automation workflows so salon owners and leadership teams can scale sustainably.
            </p>
          </div>

          {/* Recommended 3-Step Implementation Pathway */}
          <section className="mt-10 rounded-3xl bg-neutral-50 p-7 sm:p-9 border border-neutral-100">
            <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-700" />
              <span>Implementation Roadmap for Salon Teams</span>
            </h2>
            <div className="mt-6 grid sm:grid-cols-3 gap-6">
              <div className="rounded-2xl bg-white p-5 shadow-xs border border-neutral-100">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-700 text-xs font-bold text-white mb-3">1</span>
                <h3 className="font-bold text-sm text-neutral-900">Review In-Depth Guides</h3>
                <p className="mt-1.5 text-xs text-neutral-600 leading-relaxed">
                  Understand core business levers, benchmarks, and common pitfalls by reading through the curated articles below.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-xs border border-neutral-100">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-700 text-xs font-bold text-white mb-3">2</span>
                <h3 className="font-bold text-sm text-neutral-900">Standardize with SOPs</h3>
                <p className="mt-1.5 text-xs text-neutral-600 leading-relaxed">
                  Equip your receptionists and stylists with printable checklists, attendance policies, and consultation templates.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-xs border border-neutral-100">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-700 text-xs font-bold text-white mb-3">3</span>
                <h3 className="font-bold text-sm text-neutral-900">Automate in Aura OS</h3>
                <p className="mt-1.5 text-xs text-neutral-600 leading-relaxed">
                  Lock in consistency by running online bookings, GST checkout, stylist commissions, and stock reordering through Aura.
                </p>
              </div>
            </div>
          </section>

          {/* Curated Blog Articles & Guides */}
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-neutral-900 flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-purple-700" />
              <span>Recommended Guides & Playbooks</span>
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {displayPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group rounded-3xl border border-neutral-100 bg-white p-6 shadow-sm hover:border-purple-200 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full">
                      {post.category}
                    </span>
                    <h3 className="mt-4 font-bold text-base text-neutral-900 group-hover:text-purple-700 transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-xs text-neutral-600 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-purple-700">
                    <span>Read Guide</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Quick Hub Navigation */}
          <div className="mt-14 pt-8 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/resources"
              className="text-sm font-bold text-purple-700 hover:text-purple-900 underline underline-offset-4"
            >
              ← Explore all resource hubs
            </Link>
            <div className="flex gap-2">
              <Link
                href="/calculators"
                className="rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold text-neutral-700 hover:bg-purple-50 hover:text-purple-700 transition-colors"
              >
                Salon Calculators
              </Link>
              <Link
                href="/templates"
                className="rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold text-neutral-700 hover:bg-purple-50 hover:text-purple-700 transition-colors"
              >
                Free Templates
              </Link>
              <Link
                href="/glossary"
                className="rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold text-neutral-700 hover:bg-purple-50 hover:text-purple-700 transition-colors"
              >
                Industry Glossary
              </Link>
            </div>
          </div>
        </Container>
      </article>
    </>
  );
}

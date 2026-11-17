import type { Metadata } from "next";
import Link from "next/link";
import { PAGE_SEO, breadcrumbJsonLd } from "@/lib/seo";
import { BLOG_POSTS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import BlogPageClient from "./BlogPageClient";

export const metadata: Metadata = PAGE_SEO["/blog"];

export default function BlogPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <BlogPageClient />

      {/* Semantic Search Engine Crawlable Index for All Articles */}
      <section className="bg-neutral-50/60 py-12 border-t border-neutral-100">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-xl font-bold text-neutral-900">Complete Salon Operations Archive</h2>
            <p className="mt-1 text-xs text-neutral-500">
              Browse all {BLOG_POSTS.length} educational guides, playbooks, and business frameworks:
            </p>
          </div>
          <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 text-xs">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="rounded-xl border border-neutral-200/80 bg-white p-3 hover:border-purple-300 hover:text-purple-700 transition-colors"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 block mb-0.5">
                  {post.category}
                </span>
                <span className="font-semibold text-neutral-800 line-clamp-2">
                  {post.title}
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

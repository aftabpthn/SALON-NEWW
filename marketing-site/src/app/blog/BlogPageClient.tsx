"use client";

import { useState, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, SearchX, Sparkles } from "lucide-react";
import { BLOG_POSTS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { GridBackground } from "@/components/ui/GridBackground";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { BLOG_META_HI } from "@/lib/translations";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { getBlogFallbackImage, getBlogImage } from "@/lib/blog-images";

const POSTS_PER_PAGE = 12;

export default function BlogPage() {
  const { language, t } = useLanguage();
  const reveal = useScrollReveal();
  const [currentPage, setCurrentPage] = useState(1);

  const postsSectionRef = useRef<HTMLDivElement | null>(null);

  const totalPages = Math.ceil(BLOG_POSTS.length / POSTS_PER_PAGE);

  const currentPosts = useMemo(() => {
    const start = (currentPage - 1) * POSTS_PER_PAGE;
    return BLOG_POSTS.slice(start, start + POSTS_PER_PAGE);
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    if (postsSectionRef.current) {
      postsSectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 380, behavior: "smooth" });
    }
  };

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div ref={reveal as React.RefObject<HTMLDivElement | null>} className="overflow-x-clip">
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#FFFDFB_0%,#F8F4FF_42%,#ECE4FF_100%)] pb-12 pt-8 sm:pb-16 sm:pt-10 md:pb-24 lg:pt-28">
        <GridBackground className="opacity-25" />
        <div className="absolute -left-24 top-24 h-80 w-80 rounded-full bg-[var(--aura-purple)]/12 blur-3xl" aria-hidden="true" />
        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#B89CFF]/20 blur-3xl" aria-hidden="true" />
        <Container size="narrow" className="relative z-10">
          <div className="fade-in-up mx-auto max-w-2xl text-center">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--aura-purple)]/15 bg-white/75 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-[var(--aura-purple)] shadow-[0_10px_30px_rgba(111,79,216,0.08)] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t("blog.badge")}
            </span>
            <h1 className="text-balance text-[clamp(2.5rem,6vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.05em] text-[var(--aura-heading)]">
              {t("blog.title")}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-8 text-[var(--aura-body)] md:text-lg">
              {t("blog.body")}
            </p>
          </div>
        </Container>
      </section>

      <section ref={postsSectionRef} className="relative bg-white pb-20 md:pb-28 pt-8 md:pt-12 scroll-mt-24">
        <Container>
          {/* Mobile View: Compact Horizontal Swipeable Posts */}
          <div className="md:hidden">
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--aura-purple)]">
                Latest Articles ({BLOG_POSTS.length})
              </span>
              <span className="text-[11px] text-[var(--aura-muted)]">Swipe horizontal →</span>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 pt-1 scrollbar-none snap-x snap-mandatory -mx-4 px-4">
              {BLOG_POSTS.slice(0, 12).map((post, i) => {
                const translated = language === "hi" ? BLOG_META_HI[post.slug] : undefined;
                const image = getBlogImage(post);
                return (
                  <article
                    key={post.slug}
                    className="w-[78vw] max-w-[290px] shrink-0 snap-start rounded-2xl border border-[var(--aura-border)] bg-white p-4 shadow-sm flex flex-col justify-between"
                  >
                    <Link href={`/blog/${post.slug}`} className="block group">
                      <div className="relative h-32 w-full overflow-hidden rounded-xl bg-[var(--aura-lavender)] mb-3">
                        <Image
                          src={image}
                          alt={translated?.title ?? post.title}
                          fill
                          sizes="290px"
                          priority={i === 0}
                          onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src = getBlogFallbackImage(post);
                          }}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="rounded-full bg-[var(--aura-lavender)] px-2 py-0.5 text-[10px] font-semibold text-[var(--aura-purple)]">
                          {translated?.category ?? post.category}
                        </span>
                        <span className="flex items-center gap-1 text-[10px] text-[var(--aura-muted)]">
                          <Clock className="h-2.5 w-2.5" />
                          {translated?.readTime ?? post.readTime}
                        </span>
                      </div>
                      <h2 className="text-sm font-bold leading-snug text-[var(--aura-heading)] line-clamp-2">
                        {translated?.title ?? post.title}
                      </h2>
                      <p className="mt-1 line-clamp-2 text-xs text-[var(--aura-body)]">
                        {translated?.excerpt ?? post.excerpt}
                      </p>
                    </Link>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--aura-purple)]"
                    >
                      {t("blog.read")} <ArrowRight className="h-3 w-3" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Desktop View: Standard Grid */}
          <div className="hidden md:block">
            <div key={currentPage} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {currentPosts.map((post, i) => {
                const translated = language === "hi" ? BLOG_META_HI[post.slug] : undefined;
                const isFeatured = currentPage === 1 && i === 0;
                const image = getBlogImage(post);
                return (
                  <article
                    key={post.slug}
                    style={{ animationDelay: `${Math.min(i * 50, 300)}ms` }}
                    className={`animate-in fade-in slide-in-from-bottom-5 fill-mode-both ${isFeatured ? "md:col-span-2 lg:col-span-3" : ""}`}
                  >
                    <Link href={`/blog/${post.slug}`} className="group block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--aura-purple)]">
                      <div className={`h-full overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/85 shadow-[0_18px_60px_rgba(72,45,151,0.08)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--aura-purple)]/25 hover:shadow-[0_28px_80px_rgba(72,45,151,0.16)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${isFeatured ? "lg:flex" : ""}`}>
                        {currentPage === 1 && (
                          <div className={`relative shrink-0 overflow-hidden bg-[var(--aura-lavender)] ${isFeatured ? "h-56 lg:h-auto lg:w-2/5" : "h-44"}`}>
                            <Image
                              src={image}
                              alt={translated?.title ?? post.title}
                              fill
                              priority={i < 3}
                              sizes={isFeatured ? "(min-width: 1024px) 40vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"}
                              onError={(event) => {
                                event.currentTarget.onerror = null;
                                event.currentTarget.src = getBlogFallbackImage(post);
                              }}
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                            />
                          </div>
                        )}
                        <div className="flex flex-1 flex-col p-6 sm:p-7">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="rounded-full bg-[var(--aura-lavender)] px-2.5 py-0.5 text-xs font-semibold text-[var(--aura-purple)]">
                              {translated?.category ?? post.category}
                            </span>
                            <span className="flex items-center gap-1 text-xs text-[var(--aura-muted)]">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              {translated?.readTime ?? post.readTime}
                            </span>
                            {isFeatured && (
                              <span className="rounded-full bg-[var(--aura-purple)] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
                                {t("blog.featured")}
                              </span>
                            )}
                          </div>
                          <h2 className={`mt-4 font-bold leading-snug tracking-[-0.01em] text-[var(--aura-heading)] transition-colors duration-300 group-hover:text-[var(--aura-purple)] motion-reduce:transition-none ${isFeatured ? "text-xl md:text-2xl" : "text-base"}`}>
                            {translated?.title ?? post.title}
                          </h2>
                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--aura-body)]">
                            {translated?.excerpt ?? post.excerpt}
                          </p>
                          <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-[var(--aura-purple)]">
                            {t("blog.read")}
                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Pagination Navigation (Desktop only) */}
          {totalPages > 1 && (
            <div className="hidden md:flex mt-12 flex-col items-center justify-center gap-4 sm:flex-row sm:justify-between md:mt-16 border-t border-[var(--aura-border)] pt-8">
              <p className="text-xs text-[var(--aura-muted)] font-medium">
                Showing <span className="text-[var(--aura-heading)] font-semibold">{(currentPage - 1) * POSTS_PER_PAGE + 1}</span> to <span className="text-[var(--aura-heading)] font-semibold">{Math.min(currentPage * POSTS_PER_PAGE, BLOG_POSTS.length)}</span> of <span className="text-[var(--aura-heading)] font-semibold">{BLOG_POSTS.length}</span> articles
              </p>

              <div className="flex items-center gap-1.5 sm:gap-2">
                {/* Prev Page Button */}
                <button
                  onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  aria-label="Previous Page"
                  className="inline-flex h-9 items-center gap-1 rounded-xl border border-[var(--aura-border)] bg-white px-3 text-xs font-medium text-[var(--aura-heading)] shadow-sm transition-all duration-200 hover:border-[var(--aura-purple)]/40 hover:text-[var(--aura-purple)] disabled:pointer-events-none disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Prev</span>
                </button>

                {/* Page Number Buttons */}
                <div className="flex items-center gap-1">
                  {getPageNumbers().map((pageNum, idx) => {
                    if (pageNum === "...") {
                      return (
                        <span key={`ellipsis-${idx}`} className="px-2 text-xs text-[var(--aura-muted)] select-none">
                          ...
                        </span>
                      );
                    }

                    const page = pageNum as number;
                    const isActive = page === currentPage;

                    return (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        aria-current={isActive ? "page" : undefined}
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold transition-all duration-200 ${
                          isActive
                            ? "bg-[var(--aura-purple)] text-white shadow-[0_8px_20px_rgba(111,79,216,0.3)]"
                            : "border border-[var(--aura-border)] bg-white/80 text-[var(--aura-heading)] hover:border-[var(--aura-purple)]/30 hover:bg-[var(--aura-lavender)]/50"
                        }`}
                      >
                        {page}
                      </button>
                    );
                  })}
                </div>

                {/* Next Page Button */}
                <button
                  onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  aria-label="Next Page"
                  className="inline-flex h-9 items-center gap-1 rounded-xl border border-[var(--aura-border)] bg-white px-3 text-xs font-medium text-[var(--aura-heading)] shadow-sm transition-all duration-200 hover:border-[var(--aura-purple)]/40 hover:text-[var(--aura-purple)] disabled:pointer-events-none disabled:opacity-40"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {BLOG_POSTS.length === 0 && (
            <div className="rounded-[1.5rem] border border-dashed border-[var(--aura-border-strong)] bg-white/70 px-6 py-14 text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--aura-lavender)] ring-8 ring-[var(--aura-lavender-strong)]/50">
                <SearchX className="h-7 w-7 text-[var(--aura-purple)]" aria-hidden="true" />
              </div>
              <p className="mx-auto max-w-sm text-sm leading-6 text-[var(--aura-body)]">{t("blog.empty")}</p>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}

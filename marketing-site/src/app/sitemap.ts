import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { BLOG_POSTS } from "@/lib/constants";
import { CORE_PRODUCT_PAGES } from "@/lib/authority-assets";
import { CITY_PAGES, COMPARISON_PAGES, PRIORITY_CITY_SLUGS } from "@/lib/seo-enhancements";

const BASE_URL = SITE_URL;

/**
 * Focused high-intent sitemap (~60 priority commercial URLs) so Googlebot
 * concentrates crawl budget on core product, comparison, and Tier-1 city pages
 * instead of 567 programmatic URLs on a growing domain.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1.0 },
    { url: `${BASE_URL}/best-salon-software-in-india`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.95 },
    { url: `${BASE_URL}/platform`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${BASE_URL}/owner-crm`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.85 },
    { url: `${BASE_URL}/customer-app`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.85 },
    { url: `${BASE_URL}/staff-app`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.85 },
    { url: `${BASE_URL}/workflows`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.85 },
    { url: `${BASE_URL}/trial`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.85 },
    { url: `${BASE_URL}/pricing`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/demo`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/features`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.75 },
    { url: `${BASE_URL}/compare`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.75 },
    { url: `${BASE_URL}/salon-software`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.75 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${BASE_URL}/faq`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
  ];

  const featureRoutes = [
    "appointments", "billing", "client-crm", "compliance",
    "finance", "inventory", "marketing-ai", "staff-management", "white-label",
  ].map((slug) => ({
    url: `${BASE_URL}/features/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  const coreProductRoutes = CORE_PRODUCT_PAGES.map((item) => ({
    url: `${BASE_URL}/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const comparisonRoutes = COMPARISON_PAGES.map((item) => ({
    url: `${BASE_URL}/compare/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.78,
  }));

  const priorityCityRoutes = CITY_PAGES
    .filter((city) => PRIORITY_CITY_SLUGS.has(city.slug))
    .map((city) => ({
      url: `${BASE_URL}/salon-software/${city.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority:
        city.slug === "mumbai" || city.slug === "pune" || city.slug === "bangalore" || city.slug === "delhi" || city.slug === "maharashtra"
          ? 0.9
          : 0.82,
    }));

  const cornerstoneBlogRoutes = BLOG_POSTS
    .filter((post) => post.date >= "2026-01-01")
    .slice(0, 12)
    .map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    }));

  return [
    ...staticRoutes,
    ...coreProductRoutes,
    ...comparisonRoutes,
    ...featureRoutes,
    ...priorityCityRoutes,
    ...cornerstoneBlogRoutes,
  ];
}

import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const AI_AND_SEARCH_BOTS = [
  "*",
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "CCBot",
  "Applebot-Extended",
  "FacebookBot",
  "Meta-ExternalAgent",
  "Bytespider",
  "DuckAssistBot",
  "cohere-ai",
  "YouBot",
  "Amazonbot",
  "MistralAI-User",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: AI_AND_SEARCH_BOTS.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: ["/api/", "/admin/"],
    })),
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

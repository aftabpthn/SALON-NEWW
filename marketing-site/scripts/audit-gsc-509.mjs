import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const SITE_URL = "https://aurashinecrm.com";

// 1. Read GSC Table.csv
const tableCsvPath = path.join(rootDir, "gsc-export/Table.csv");
if (!fs.existsSync(tableCsvPath)) {
  console.error("Error: gsc-export/Table.csv not found.");
  process.exit(1);
}

const tableContent = fs.readFileSync(tableCsvPath, "utf8");
const lines = tableContent.split("\n").map((l) => l.trim()).filter(Boolean);
const gscUrls = [];
for (let i = 1; i < lines.length; i++) {
  const parts = lines[i].split(",");
  if (parts[0]) {
    gscUrls.push(parts[0].trim());
  }
}

console.log(`Loaded ${gscUrls.length} URLs from GSC export Table.csv.`);

// 2. Read Sitemap XML
const sitemapPath = path.join(rootDir, ".next/server/app/sitemap.xml.body");
let sitemapUrls = new Set();
if (fs.existsSync(sitemapPath)) {
  const sitemapXml = fs.readFileSync(sitemapPath, "utf8");
  const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)];
  locMatches.forEach((m) => sitemapUrls.add(m[1].trim()));
}
console.log(`Loaded ${sitemapUrls.size} URLs from built sitemap.xml.`);

// 3. Read Prerender manifest
const pmPath = path.join(rootDir, ".next/prerender-manifest.json");
const pm = JSON.parse(fs.readFileSync(pmPath, "utf8"));
const prerenderedRoutes = new Set(Object.keys(pm.routes));

// Category classifier
function categorizeUrl(route) {
  if (route === "/") return "Homepage";
  const seg1 = route.split("/")[1] || "";
  if (seg1 === "salon-software") return "Salon Software / City Pages";
  if (seg1 === "blog") return "Blog";
  if (seg1 === "glossary") return "Glossary";
  if (seg1 === "features") return "Features";
  if (seg1 === "help") return "Help Documentation";
  if (seg1 === "solutions") return "Solutions";
  if (seg1 === "use-cases") return "Use Cases";
  if (seg1 === "calculators") return "Calculators";
  if (seg1 === "templates") return "Templates";
  if (seg1 === "integrations") return "Integrations";
  if (seg1 === "resources") return "Resources";
  return "Other (Core & Legal)";
}

// Map link graph
const allRoutes = [...prerenderedRoutes].filter((r) => !r.startsWith("/_") && !r.includes("."));
const incomingLinks = new Map();
const outgoingLinks = new Map();
allRoutes.forEach((r) => {
  incomingLinks.set(r, new Set());
  outgoingLinks.set(r, new Set());
});

for (const route of allRoutes) {
  let htmlPath = path.join(rootDir, ".next/server/app", route === "/" ? "index.html" : `${route}.html`);
  if (!fs.existsSync(htmlPath)) {
    const alt1 = path.join(rootDir, ".next/server/app", route, "page.html");
    if (fs.existsSync(alt1)) htmlPath = alt1;
    else {
      const alt2 = path.join(rootDir, ".next/server/app", route, "index.html");
      if (fs.existsSync(alt2)) htmlPath = alt2;
    }
  }
  if (!fs.existsSync(htmlPath)) continue;

  const html = fs.readFileSync(htmlPath, "utf8");
  const hrefMatches = html.matchAll(/href=["'](\/[^"'#?]*)["']/g);
  for (const m of hrefMatches) {
    let target = m[1];
    if (target.length > 1 && target.endsWith("/")) target = target.slice(0, -1);
    if (incomingLinks.has(target)) {
      outgoingLinks.get(route).add(target);
      incomingLinks.get(target).add(route);
    }
  }
}

// 4. Audit every GSC URL individually
const auditResults = [];
const sectionCounts = {};
const titlesMap = new Map();
const descMap = new Map();

for (const fullUrl of gscUrls) {
  const route = fullUrl.replace(SITE_URL, "") || "/";
  const section = categorizeUrl(route);
  sectionCounts[section] = (sectionCounts[section] || 0) + 1;

  let exists = prerenderedRoutes.has(route) || fs.existsSync(path.join(rootDir, `src/app${route === "/" ? "" : route}`));
  let isRedirect = route === "/tools";
  let httpStatus = isRedirect ? 301 : (exists ? 200 : 404);
  let inSitemap = sitemapUrls.has(fullUrl);

  let htmlPath = path.join(rootDir, ".next/server/app", route === "/" ? "index.html" : `${route}.html`);
  if (!fs.existsSync(htmlPath)) {
    const alt1 = path.join(rootDir, ".next/server/app", route, "page.html");
    if (fs.existsSync(alt1)) htmlPath = alt1;
    else {
      const alt2 = path.join(rootDir, ".next/server/app", route, "index.html");
      if (fs.existsSync(alt2)) htmlPath = alt2;
    }
  }

  let title = "";
  let metaDesc = "";
  let canonical = "";
  let metaRobots = "index, follow";
  let h1 = "";
  let wordCount = 0;
  let schemas = [];
  let isHtmlRendered = false;

  if (fs.existsSync(htmlPath)) {
    isHtmlRendered = true;
    const html = fs.readFileSync(htmlPath, "utf8");
    title = (html.match(/<title>([^<]+)<\/title>/)?.[1] || "").replace(/&amp;/g, "&").trim();
    metaDesc = (html.match(/<meta name="description" content="([^"]*)"/)?.[1] || "").replace(/&amp;/g, "&").trim();
    canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] || "";
    metaRobots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1] || "index, follow";
    h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] || "").replace(/<[^>]+>/g, "").trim();

    const plainText = html
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/<svg[\s\S]*?<\/svg>/gi, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    wordCount = plainText.split(" ").filter(Boolean).length;

    const schemaMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    for (const sm of schemaMatches) {
      try {
        const parsed = JSON.parse(sm[1]);
        const type = parsed["@type"] || "Schema";
        schemas.push(type);
      } catch (e) {}
    }

    if (title) {
      if (!titlesMap.has(title)) titlesMap.set(title, []);
      titlesMap.get(title).push(fullUrl);
    }
    if (metaDesc) {
      if (!descMap.has(metaDesc)) descMap.set(metaDesc, []);
      descMap.get(metaDesc).push(fullUrl);
    }
  }

  const incomingSet = incomingLinks.get(route) || new Set();
  const incomingCount = [...incomingSet].filter((s) => s !== route).length;

  // Priority classification
  // P0 - Commercial core & homepage
  // P1 - High value features & solutions
  // P2 - Useful educational & resource pages
  // P3 - Pages requiring content depth
  // P4 - Redirects or non-indexable
  let priority = "P2";
  let recommendation = "Index";
  let reason = "Valid educational / resource page with self canonical and incoming links";

  if (isRedirect) {
    priority = "P4";
    recommendation = "Do Not Index (301 Redirect)";
    reason = "URL permanently redirects to /calculators; excluded from sitemap";
  } else if (
    [
      "/",
      "/pricing",
      "/platform",
      "/compare",
      "/salon-pos-software",
      "/salon-crm-software",
      "/salon-booking-software",
      "/salon-management-software",
      "/best-salon-software-in-india",
      "/demo",
    ].includes(route)
  ) {
    priority = "P0";
    recommendation = "High Priority Index";
    reason = "Core commercial driver for demo bookings and direct product intent";
  } else if (
    section === "Features" ||
    section === "Solutions" ||
    [
      "/beauty-salon-software",
      "/spa-management-software",
      "/hair-salon-software",
      "/nail-salon-software",
      "/skin-clinic-software",
      "/bridal-salon-software",
      "/salon-inventory-software",
      "/salon-chain-software",
      "/salon-franchise-software",
      "/owner-crm",
      "/staff-app",
      "/customer-app",
    ].includes(route)
  ) {
    priority = "P1";
    recommendation = "Priority Index";
    reason = "Commercial feature/vertical solution page targeting specific salon segment";
  } else if (section === "Salon Software / City Pages") {
    // City pages: Major tier 1 cities P1, others P2
    const tier1Cities = ["delhi", "mumbai", "bangalore", "hyderabad", "pune", "chennai", "kolkata", "ahmedabad", "jaipur", "chandigarh"];
    const citySlug = route.split("/")[2] || "";
    if (tier1Cities.includes(citySlug)) {
      priority = "P1";
      recommendation = "Priority Index";
      reason = "Top Tier-1 metro market city landing page with high salon density";
    } else {
      priority = "P2";
      recommendation = "Index";
      reason = "Tier-2/3 Indian city local landing page";
    }
  } else if (section === "Blog" || section === "Calculators" || section === "Templates" || section === "Case Studies") {
    priority = "P2";
    recommendation = "Index";
    reason = "High-utility resource and educational playbook";
  } else if (section === "Glossary") {
    priority = "P2";
    recommendation = "Index";
    reason = "Defined salon operational terminology with schema";
  }

  auditResults.push({
    url: fullUrl,
    route,
    section,
    httpStatus,
    canonical,
    canonicalMatchesSelf: canonical === fullUrl,
    metaRobots,
    hasNoindex: metaRobots.includes("noindex"),
    inSitemap,
    incomingCount,
    isHtmlRendered,
    wordCount,
    h1,
    title,
    metaDesc,
    schemas: schemas.join(", "),
    priority,
    recommendation,
    reason,
  });
}

console.log("\nSection breakdown of 509 GSC URLs:", JSON.stringify(sectionCounts, null, 2));

// Generate SEO-509-URL-INVENTORY.csv
const inventoryCsvHeader = [
  "URL",
  "Section",
  "HTTP Status",
  "Canonical URL",
  "Self Canonical?",
  "Robots Directive",
  "In Sitemap?",
  "Incoming Internal Links",
  "SSR HTML Rendered?",
  "Word Count",
  "H1",
  "Title Tag",
  "Meta Description",
  "Structured Data Schemas",
  "Priority",
  "Indexing Recommendation",
  "Reason",
];

const inventoryRows = [inventoryCsvHeader];
for (const r of auditResults) {
  inventoryRows.push([
    r.url,
    `"${r.section}"`,
    r.httpStatus,
    r.canonical,
    r.canonicalMatchesSelf ? "Yes" : "No",
    `"${r.metaRobots}"`,
    r.inSitemap ? "Yes" : "No",
    r.incomingCount,
    r.isHtmlRendered ? "Yes" : "No",
    r.wordCount,
    `"${(r.h1 || "").replace(/"/g, '""')}"`,
    `"${(r.title || "").replace(/"/g, '""')}"`,
    `"${(r.metaDesc || "").replace(/"/g, '""')}"`,
    `"${r.schemas}"`,
    r.priority,
    `"${r.recommendation}"`,
    `"${r.reason.replace(/"/g, '""')}"`,
  ]);
}

fs.writeFileSync(
  path.join(rootDir, "SEO-509-URL-INVENTORY.csv"),
  inventoryRows.map((row) => row.join(",")).join("\n"),
  "utf8"
);
console.log("-> Wrote SEO-509-URL-INVENTORY.csv");

// Generate SEO-INDEXING-PRIORITY.csv
const priorityCsvHeader = [
  "URL",
  "Section",
  "HTTP Status",
  "Canonical",
  "Robots",
  "Sitemap Status",
  "Internal Link Count",
  "Content Quality",
  "Indexing Recommendation",
  "Priority",
  "Reason",
];

const priorityRows = [priorityCsvHeader];
for (const r of auditResults) {
  priorityRows.push([
    r.url,
    `"${r.section}"`,
    r.httpStatus,
    r.canonical,
    `"${r.metaRobots}"`,
    r.inSitemap ? "Included" : "Excluded",
    r.incomingCount,
    r.wordCount > 350 ? "Comprehensive" : r.wordCount > 150 ? "Moderate" : "Thin",
    `"${r.recommendation}"`,
    r.priority,
    `"${r.reason.replace(/"/g, '""')}"`,
  ]);
}

fs.writeFileSync(
  path.join(rootDir, "SEO-INDEXING-PRIORITY.csv"),
  priorityRows.map((row) => row.join(",")).join("\n"),
  "utf8"
);
console.log("-> Wrote SEO-INDEXING-PRIORITY.csv");

// Generate SEO-DUPLICATE-CONTENT-REPORT.csv
const dupRows = [["Duplicate Title / Metric", "Occurrences Count", "Sample URLs"]];
for (const [t, urls] of titlesMap.entries()) {
  if (urls.length > 1) {
    dupRows.push([`"${t.replace(/"/g, '""')}"`, urls.length, `"${urls.slice(0, 3).join("; ")}"`]);
  }
}
fs.writeFileSync(
  path.join(rootDir, "SEO-DUPLICATE-CONTENT-REPORT.csv"),
  dupRows.map((row) => row.join(",")).join("\n"),
  "utf8"
);
console.log("-> Wrote SEO-DUPLICATE-CONTENT-REPORT.csv");

// Generate SEO-INTERNAL-LINKING-REPORT.csv
const linkRows = [["URL", "Section", "Incoming Internal Links Count", "Status", "Outgoing Internal Links Count"]];
for (const r of auditResults) {
  const outSet = outgoingLinks.get(r.route) || new Set();
  linkRows.push([
    r.url,
    `"${r.section}"`,
    r.incomingCount,
    r.incomingCount === 0 ? "Orphan" : r.incomingCount <= 2 ? "Low Link Equity" : "Strong Link Equity",
    outSet.size,
  ]);
}
fs.writeFileSync(
  path.join(rootDir, "SEO-INTERNAL-LINKING-REPORT.csv"),
  linkRows.map((row) => row.join(",")).join("\n"),
  "utf8"
);
console.log("-> Wrote SEO-INTERNAL-LINKING-REPORT.csv");

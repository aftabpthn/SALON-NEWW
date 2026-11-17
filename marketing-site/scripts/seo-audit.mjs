import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const SITE_URL = "https://aurashinecrm.com";

console.log("==================================================");
console.log("   AURASHINE CRM — AUTOMATED TECHNICAL SEO AUDIT  ");
console.log("==================================================");

// 1. Read Prerender Manifest to get all pre-rendered routes
const prerenderManifestPath = path.join(rootDir, ".next/prerender-manifest.json");
if (!fs.existsSync(prerenderManifestPath)) {
  console.error("Error: .next/prerender-manifest.json not found. Run npm run build first.");
  process.exit(1);
}

const prerenderManifest = JSON.parse(fs.readFileSync(prerenderManifestPath, "utf8"));
const allRoutes = Object.keys(prerenderManifest.routes).filter(
  (r) => !r.startsWith("/_") && !r.includes(".")
);

console.log(`Discovered ${allRoutes.length} public website routes from build manifest.`);

// Category classifier
function categorizeUrl(url) {
  if (url === "/") return "Homepage";
  const seg1 = url.split("/")[1] || "";
  if (
    [
      "salon-pos-software",
      "salon-crm-software",
      "salon-booking-software",
      "salon-management-software",
      "beauty-salon-software",
      "spa-management-software",
      "barber-shop-software",
      "salon-chain-software",
      "salon-franchise-software",
      "hair-salon-software",
      "nail-salon-software",
      "skin-clinic-software",
      "bridal-salon-software",
      "salon-inventory-software",
      "best-salon-software-in-india",
      "platform",
      "owner-crm",
      "staff-app",
      "customer-app",
      "workflows",
    ].includes(seg1)
  ) {
    return "Product & Platform Pages";
  }
  if (seg1 === "features") return "Feature Pages";
  if (seg1 === "salon-software") return "Local City Hubs";
  if (seg1 === "solutions") return "Industry Solution Pages";
  if (seg1 === "pricing") return "Pricing Pages";
  if (seg1 === "blog") return "Blog & Educational Guides";
  if (seg1 === "calculators") return "Interactive Tools & Calculators";
  if (seg1 === "templates") return "SOP & Template Checklists";
  if (seg1 === "glossary") return "Industry Glossary";
  if (seg1 === "case-studies") return "Case Studies";
  if (seg1 === "resources") return "Resource Hubs";
  if (seg1 === "help") return "Help & Documentation";
  if (seg1 === "faq") return "FAQ Pages";
  if (seg1 === "for") return "Persona Solutions";
  if (seg1 === "use-cases") return "Use Cases";
  if (seg1 === "integrations") return "Integrations";
  return "Company & Legal";
}

// Map for link graph
const incomingLinks = new Map();
const outgoingLinks = new Map();
allRoutes.forEach((r) => {
  incomingLinks.set(r, new Set());
  outgoingLinks.set(r, new Set());
});

// Crawl HTML files in .next/server/app
const urlInventory = [];
const issues = {
  critical: [],
  warnings: [],
  info: [],
};

const titleOccurrences = new Map();
const descOccurrences = new Map();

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

  if (!fs.existsSync(htmlPath)) {
    issues.critical.push({
      route,
      type: "MISSING_HTML_FILE",
      message: `Prerendered HTML file missing for ${route}`,
    });
    continue;
  }

  const html = fs.readFileSync(htmlPath, "utf8");

  // Extract meta
  const title = (html.match(/<title>([^<]+)<\/title>/)?.[1] || "").replace(/&amp;/g, "&").trim();
  const metaDesc = (html.match(/<meta name="description" content="([^"]*)"/)?.[1] || "").replace(/&amp;/g, "&").trim();
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] || "";
  const metaRobots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1] || "index, follow";
  const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] || "").replace(/<[^>]+>/g, "").trim();

  // Schemas
  const schemaMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const schemasFound = [];
  for (const sm of schemaMatches) {
    try {
      const parsed = JSON.parse(sm[1]);
      const type = parsed["@type"] || (Array.isArray(parsed) ? "Array" : "Unknown");
      schemasFound.push(type);
    } catch (e) {
      // ignore parse err
    }
  }

  // Word count (strip script, style, svg, html tags)
  const plainText = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<svg[\s\S]*?<\/svg>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const wordCount = plainText.split(" ").filter(Boolean).length;

  // Extract outgoing links
  const hrefMatches = html.matchAll(/href=["'](\/[^"'#?]*)["']/g);
  for (const m of hrefMatches) {
    let target = m[1];
    if (target.length > 1 && target.endsWith("/")) target = target.slice(0, -1);
    if (incomingLinks.has(target)) {
      outgoingLinks.get(route).add(target);
      incomingLinks.get(target).add(route);
    }
  }

  // Record titles & descriptions for duplicate detection
  if (title) {
    if (!titleOccurrences.has(title)) titleOccurrences.set(title, []);
    titleOccurrences.get(title).push(route);
  }
  if (metaDesc) {
    if (!descOccurrences.has(metaDesc)) descOccurrences.set(metaDesc, []);
    descOccurrences.get(metaDesc).push(route);
  }

  urlInventory.push({
    route,
    url: `${SITE_URL}${route === "/" ? "" : route}`,
    category: categorizeUrl(route),
    title,
    metaDesc,
    h1,
    canonical,
    metaRobots,
    wordCount,
    schemasFound: schemasFound.join(", "),
    httpStatus: 200,
  });
}

// Compute incoming links & check anomalies
for (const item of urlInventory) {
  const sources = incomingLinks.get(item.route) || new Set();
  const externalSources = [...sources].filter((s) => s !== item.route);
  item.incomingLinksCount = externalSources.length;

  const expectedCanonical = `${SITE_URL}${item.route === "/" ? "" : item.route}`;

  // Issue checks
  if (item.route === "/tools") {
    // Known 301 redirect
    continue;
  }

  if (!item.title) {
    issues.critical.push({ route: item.route, type: "MISSING_TITLE", message: "Title tag is missing" });
  }

  if (!item.canonical) {
    issues.critical.push({ route: item.route, type: "MISSING_CANONICAL", message: "Canonical link tag missing" });
  } else if (item.canonical !== expectedCanonical && item.route !== "/") {
    issues.critical.push({
      route: item.route,
      type: "CANONICAL_MISMATCH",
      message: `Canonical points to ${item.canonical} instead of self ${expectedCanonical}`,
    });
  }

  if (!item.h1) {
    issues.critical.push({ route: item.route, type: "MISSING_H1", message: "Primary H1 tag missing" });
  }

  if (item.incomingLinksCount === 0 && item.route !== "/") {
    issues.warnings.push({ route: item.route, type: "ORPHAN_PAGE", message: "Zero incoming internal links" });
  }

  if (item.wordCount < 200) {
    issues.warnings.push({
      route: item.route,
      type: "THIN_CONTENT",
      message: `Word count is low (${item.wordCount} words)`,
    });
  }
}

// Check duplicate titles
for (const [title, list] of titleOccurrences.entries()) {
  if (list.length > 1) {
    issues.warnings.push({
      type: "DUPLICATE_TITLE",
      title,
      routes: list,
      count: list.length,
    });
  }
}

console.log("\n==================================================");
console.log("                AUDIT SUMMARY RESULTS             ");
console.log("==================================================");
console.log(`Total URLs Audited:            ${urlInventory.length}`);
console.log(`Critical Technical Issues:     ${issues.critical.length}`);
console.log(`Technical Warnings:            ${issues.warnings.length}`);
console.log(`Orphan Pages (0 links):        ${issues.warnings.filter((w) => w.type === "ORPHAN_PAGE").length}`);
console.log(`Canonical Conflicts:           ${issues.critical.filter((c) => c.type === "CANONICAL_MISMATCH").length}`);
console.log(`Missing Canonical Tags:        ${issues.critical.filter((c) => c.type === "MISSING_CANONICAL").length}`);
console.log(`Missing Title Tags:            ${issues.critical.filter((c) => c.type === "MISSING_TITLE").length}`);
console.log(`Missing H1 Tags:               ${issues.critical.filter((c) => c.type === "MISSING_H1").length}`);

// Generate SEO-URL-INVENTORY.csv
const csvRows = [
  [
    "URL",
    "Category",
    "HTTP Status",
    "Title",
    "Meta Description",
    "H1",
    "Canonical URL",
    "Robots Directive",
    "Word Count",
    "Incoming Internal Links",
    "Structured Data Schemas",
    "Indexability Status",
  ],
];

for (const item of urlInventory) {
  csvRows.push([
    item.url,
    item.category,
    item.httpStatus,
    `"${(item.title || "").replace(/"/g, '""')}"`,
    `"${(item.metaDesc || "").replace(/"/g, '""')}"`,
    `"${(item.h1 || "").replace(/"/g, '""')}"`,
    item.canonical,
    item.metaRobots,
    item.wordCount,
    item.incomingLinksCount,
    `"${item.schemasFound}"`,
    item.canonical === item.url && item.metaRobots.includes("index") ? "Indexable" : "Review",
  ]);
}

const csvContent = csvRows.map((r) => r.join(",")).join("\n");
fs.writeFileSync(path.join(rootDir, "SEO-URL-INVENTORY.csv"), csvContent, "utf8");
console.log("\n-> Generated SEO-URL-INVENTORY.csv");

// Generate SEO-ISSUES.json
fs.writeFileSync(path.join(rootDir, "SEO-ISSUES.json"), JSON.stringify(issues, null, 2), "utf8");
console.log("-> Generated SEO-ISSUES.json");

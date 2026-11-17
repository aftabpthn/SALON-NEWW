import fs from "fs";
import path from "path";

const prerenderManifest = JSON.parse(fs.readFileSync(".next/prerender-manifest.json", "utf8"));
const routes = Object.keys(prerenderManifest.routes);

console.log(`Auditing ${routes.length} prerendered routes...`);

const results = [];
let canonicalToHomeCount = 0;
let defaultTitleCount = 0;
let thinContentCount = 0; // < 250 words
let missingH1Count = 0;
let missingCanonicalCount = 0;

for (const route of routes) {
  if (route.startsWith("/_") || route.includes(".")) continue; // skip internal or files

  // Determine html file path in .next/server/app
  let htmlPath = path.join(".next/server/app", route === "/" ? "index.html" : `${route}.html`);
  if (!fs.existsSync(htmlPath)) {
    // Try nested directory /index.html or route/page.html
    const altPath = path.join(".next/server/app", route, "page.html");
    if (fs.existsSync(altPath)) htmlPath = altPath;
    else {
      const alt2 = path.join(".next/server/app", `${route}/index.html`);
      if (fs.existsSync(alt2)) htmlPath = alt2;
    }
  }

  if (!fs.existsSync(htmlPath)) {
    if (!canonical || !h1 || isThin) {
    console.log("Issue detected on route:", route, { hasCanonical: !!canonical, hasH1: !!h1, wordCount });
  }

  results.push({
      route,
      error: "HTML_FILE_NOT_FOUND",
      htmlPath
    });
    continue;
  }

  const html = fs.readFileSync(htmlPath, "utf8");
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] || "";
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] || "";
  const metaRobots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1] || "";
  const metaDesc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] || "";
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.replace(/<[^>]+>/g, "").trim() || "";
  
  const textOnly = html.replace(/<script[\s\S]*?<\/script>/gi, "")
                       .replace(/<style[\s\S]*?<\/style>/gi, "")
                       .replace(/<svg[\s\S]*?<\/svg>/gi, "")
                       .replace(/<[^>]+>/g, " ")
                       .replace(/\s+/g, " ")
                       .trim();
  const wordCount = textOnly.split(" ").filter(Boolean).length;

  const isCanonicalToHome = canonical === "https://aurashinecrm.com" && route !== "/";
  const isDefaultTitle = title.includes("Aura — All-in-One Salon CRM, POS, Booking & Business Operating System") && route !== "/";
  const isThin = wordCount < 250;

  if (isCanonicalToHome) canonicalToHomeCount++;
  if (isDefaultTitle) defaultTitleCount++;
  if (isThin) thinContentCount++;
  if (!h1) missingH1Count++;
  if (!canonical) missingCanonicalCount++;

  if (!canonical || !h1 || isThin) {
    console.log("Issue detected on route:", route, { hasCanonical: !!canonical, hasH1: !!h1, wordCount });
  }

  results.push({
    route,
    title,
    metaDesc,
    canonical,
    metaRobots,
    h1,
    wordCount,
    isCanonicalToHome,
    isDefaultTitle,
    isThin,
  });
}

console.log("\n=== AUDIT SUMMARY ===");
console.log(`Total Public Routes Audited: ${results.length}`);
console.log(`CRITICAL: Canonical pointing to Homepage (instead of self): ${canonicalToHomeCount}`);
console.log(`CRITICAL: Generic/Default Title Tag: ${defaultTitleCount}`);
console.log(`WARNING: Thin Content (< 250 words): ${thinContentCount}`);
console.log(`Missing H1: ${missingH1Count}`);
console.log(`Missing Canonical: ${missingCanonicalCount}`);

// Breakdown of routes with canonical pointing to homepage
const badCanonicalBySection = {};
for (const r of results) {
  if (r.isCanonicalToHome) {
    const sec = r.route.split("/")[1] || "root";
    badCanonicalBySection[sec] = (badCanonicalBySection[sec] || 0) + 1;
  }
}
console.log("\nRoutes with Canonical Pointing to Homepage by Section:", JSON.stringify(badCanonicalBySection, null, 2));

// Breakdown of routes with generic title
const badTitleBySection = {};
for (const r of results) {
  if (r.isDefaultTitle) {
    const sec = r.route.split("/")[1] || "root";
    badTitleBySection[sec] = (badTitleBySection[sec] || 0) + 1;
  }
}
console.log("\nRoutes with Generic Title by Section:", JSON.stringify(badTitleBySection, null, 2));

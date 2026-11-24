import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const appDir = path.join(rootDir, ".next/server/app");

const manifestPath = path.join(rootDir, ".next/prerender-manifest.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const routes = Object.keys(manifest.routes).filter(r => !r.startsWith("/_") && !r.includes("."));

console.log(`Auditing ${routes.length} pre-rendered routes for SEMrush criteria...`);

const allIssues = {
  errors: new Map(), // route -> array of errors
  warnings: new Map(), // route -> array of warnings
  notices: new Map(), // route -> array of notices
};

function addIssue(map, route, issue) {
  if (!map.has(route)) map.set(route, []);
  map.get(route).push(issue);
}

// Check existence of all route files
const availableRoutes = new Set(routes);

// Also check public files
const publicDir = path.join(rootDir, "public");

for (const route of routes) {
  let htmlPath = path.join(appDir, route === "/" ? "index.html" : `${route}.html`);
  if (!fs.existsSync(htmlPath)) {
    const alt = path.join(appDir, route, "page.html");
    if (fs.existsSync(alt)) htmlPath = alt;
  }
  if (!fs.existsSync(htmlPath)) continue;

  const html = fs.readFileSync(htmlPath, "utf8");

  // 1. Title checks
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : "";
  if (!title) {
    addIssue(allIssues.errors, route, "Missing title tag");
  } else {
    if (title.length > 70) {
      addIssue(allIssues.warnings, route, `Title too long (${title.length} chars > 70): "${title}"`);
    } else if (title.length < 10) {
      addIssue(allIssues.warnings, route, `Title too short (${title.length} chars < 10): "${title}"`);
    }
  }

  // 2. Meta description checks
  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i) ||
                    html.match(/<meta\s+content=["']([^"']*)["']\s+name=["']description["']/i);
  const desc = descMatch ? descMatch[1].trim() : "";
  if (!desc) {
    addIssue(allIssues.errors, route, "Missing meta description");
  } else {
    if (desc.length > 160) {
      addIssue(allIssues.warnings, route, `Meta description too long (${desc.length} chars > 160)`);
    } else if (desc.length < 50) {
      addIssue(allIssues.warnings, route, `Meta description too short (${desc.length} chars < 50)`);
    }
  }

  // 3. H1 checks
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1Matches.length === 0) {
    addIssue(allIssues.errors, route, "Missing H1 tag");
  } else if (h1Matches.length > 1) {
    addIssue(allIssues.warnings, route, `Multiple H1 tags (${h1Matches.length})`);
  }

  // 4. Broken internal links
  const hrefMatches = [...html.matchAll(/href=["'](\/[^"'#?]*)["']/g)];
  for (const m of hrefMatches) {
    let link = m[1];
    if (link.length > 1 && link.endsWith("/")) link = link.slice(0, -1);
    if (link === "" || link === "/") continue;
    // Check if it exists in availableRoutes or is a static asset in public/ or api route
    if (!availableRoutes.has(link) && !link.startsWith("/api") && !link.startsWith("/_next") && !link.startsWith("/media") && !link.startsWith("/images") && !link.startsWith("/pictures")) {
      const pubPath = path.join(publicDir, link);
      if (!fs.existsSync(pubPath)) {
        addIssue(allIssues.errors, route, `Broken internal link to: ${link}`);
      }
    }
  }

  // 5. Empty anchor tags (no text, no aria-label, no children with text)
  const emptyLinks = [...html.matchAll(/<a\b[^>]*href=["']([^"']*)["'][^>]*>\s*<\/a>/gi)];
  if (emptyLinks.length > 0) {
    addIssue(allIssues.warnings, route, `Empty anchor tag found (${emptyLinks.length})`);
  }

  // 6. Image alt attributes
  const imgMatches = [...html.matchAll(/<img\b([^>]*?)>/gi)];
  let missingAlt = 0;
  for (const img of imgMatches) {
    const attrs = img[1];
    if (!attrs.includes("alt=") || /alt=["']\s*["']/i.test(attrs)) {
      missingAlt++;
    }
  }
  if (missingAlt > 0) {
    addIssue(allIssues.warnings, route, `${missingAlt} images missing alt attribute`);
  }

  // 7. Canonical tag
  const canonicalMatches = [...html.matchAll(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/gi)];
  if (canonicalMatches.length === 0) {
    addIssue(allIssues.errors, route, "Missing canonical tag");
  } else if (canonicalMatches.length > 1) {
    addIssue(allIssues.errors, route, `Multiple canonical tags (${canonicalMatches.length})`);
  }

  // 8. Low text to HTML ratio
  const stripped = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const textRatio = (stripped.length / html.length) * 100;
  if (textRatio < 10) {
    addIssue(allIssues.notices, route, `Low text-to-HTML ratio (${textRatio.toFixed(1)}%)`);
  }
}

console.log("\n=================== TOP AUDIT FINDINGS ===================");
const sampleRoutes = ["/", "/about", "/salon-pos-software", "/calculators/average-ticket", "/features/finance", "/terms"];
for (const r of sampleRoutes) {
  console.log(`\nROUTE: ${r}`);
  console.log(`  Errors:   ${allIssues.errors.get(r)?.join("; ") || "None"}`);
  console.log(`  Warnings: ${allIssues.warnings.get(r)?.join("; ") || "None"}`);
  console.log(`  Notices:  ${allIssues.notices.get(r)?.join("; ") || "None"}`);
}

// Summary of all errors across all routes
const errorFreq = new Map();
for (const [r, errs] of allIssues.errors.entries()) {
  for (const e of errs) {
    const key = e.split(":")[0];
    errorFreq.set(key, (errorFreq.get(key) || 0) + 1);
  }
}
console.log("\n--- ERROR FREQUENCIES ---");
for (const [k, count] of errorFreq.entries()) {
  console.log(`  ${k}: ${count} occurrences`);
}

const warnFreq = new Map();
for (const [r, warns] of allIssues.warnings.entries()) {
  for (const w of warns) {
    const key = w.split("(")[0];
    warnFreq.set(key, (warnFreq.get(key) || 0) + 1);
  }
}
console.log("\n--- WARNING FREQUENCIES ---");
for (const [k, count] of warnFreq.entries()) {
  console.log(`  ${k}: ${count} occurrences`);
}

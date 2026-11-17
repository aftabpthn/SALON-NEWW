import fs from "fs";
import path from "path";

const prerenderManifest = JSON.parse(fs.readFileSync(".next/prerender-manifest.json", "utf8"));
const routes = Object.keys(prerenderManifest.routes).filter(r => !r.startsWith("/_") && !r.includes("."));

// Map of route -> incoming link count & outgoing links
const outgoingLinks = new Map();
const incomingLinks = new Map();

for (const r of routes) {
  outgoingLinks.set(r, new Set());
  incomingLinks.set(r, new Set());
}

for (const route of routes) {
  let htmlPath = path.join(".next/server/app", route === "/" ? "index.html" : `${route}.html`);
  if (!fs.existsSync(htmlPath)) {
    const altPath = path.join(".next/server/app", route, "page.html");
    if (fs.existsSync(altPath)) htmlPath = altPath;
    else {
      const alt2 = path.join(".next/server/app", `${route}/index.html`);
      if (fs.existsSync(alt2)) htmlPath = alt2;
    }
  }

  if (!fs.existsSync(htmlPath)) continue;

  const html = fs.readFileSync(htmlPath, "utf8");
  // Find all href="..."
  const hrefMatches = html.matchAll(/href=["'](\/[^"'#?]*)["']/g);
  for (const m of hrefMatches) {
    let target = m[1];
    // Clean trailing slash
    if (target.length > 1 && target.endsWith("/")) target = target.slice(0, -1);
    if (incomingLinks.has(target)) {
      outgoingLinks.get(route).add(target);
      incomingLinks.get(target).add(route);
    }
  }
}

// Find orphan pages (0 incoming links from other pages)
const orphans = [];
const lowIncoming = []; // <= 1 incoming link

for (const [route, sources] of incomingLinks.entries()) {
  if (route === "/") continue; // homepage
  // Filter out self-links
  const externalSources = [...sources].filter(s => s !== route);
  if (externalSources.length === 0) {
    orphans.push(route);
  } else if (externalSources.length <= 1) {
    lowIncoming.push({ route, sources: externalSources });
  }
}

console.log("\n=== INTERNAL LINK GRAPH AUDIT ===");
console.log(`Total Pages: ${routes.length}`);
console.log(`Orphan Pages (0 incoming internal links): ${orphans.length}`);
console.log(`Critical: Low Incoming Links (<= 1 internal link): ${lowIncoming.length}`);

// Sample orphans
console.log("Sample Orphan Pages:", orphans.slice(0, 20));

// Breakdown of orphans by category
const orphansByCategory = {};
for (const o of orphans) {
  const cat = o.split("/")[1] || "root";
  orphansByCategory[cat] = (orphansByCategory[cat] || 0) + 1;
}
console.log("\nOrphans by Category:", JSON.stringify(orphansByCategory, null, 2));

// Check Homepage outgoing links
const homeOutgoing = outgoingLinks.get("/");
console.log(`\nHomepage Outgoing Unique Internal Links: ${homeOutgoing ? homeOutgoing.size : 0}`);

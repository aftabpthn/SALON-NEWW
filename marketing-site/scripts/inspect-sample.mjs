import fs from "fs";

function testSample(filePath) {
  if (!fs.existsSync(filePath)) {
    console.log("File does not exist:", filePath);
    return;
  }
  const html = fs.readFileSync(filePath, "utf8");
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] || "NONE";
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] || "NONE";
  const metaRobots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1] || "NONE";
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.replace(/<[^>]+>/g, "").trim() || "NONE";
  const schemas = (html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) || []).length;
  
  // Extract text content inside <main> or body
  const bodyText = html.replace(/<script[\s\S]*?<\/script>/gi, "")
                       .replace(/<style[\s\S]*?<\/style>/gi, "")
                       .replace(/<svg[\s\S]*?<\/svg>/gi, "")
                       .replace(/<[^>]+>/g, " ")
                       .replace(/\s+/g, " ")
                       .trim();
  const wordCount = bodyText.split(" ").length;

  console.log({
    file: filePath,
    title,
    canonical,
    metaRobots,
    h1,
    schemasCount: schemas,
    wordCount
  });
}

console.log("--- Sample Glossary Page ---");
testSample(".next/server/app/glossary/appointment-reminder.html");

console.log("--- Sample City Page ---");
testSample(".next/server/app/salon-software/delhi.html");

console.log("--- Sample Calculator Page ---");
testSample(".next/server/app/calculators/salon-revenue.html");

console.log("--- Sample Help Page ---");
testSample(".next/server/app/help/online-booking.html");

console.log("--- Sample Solution Page ---");
testSample(".next/server/app/solutions/single-location.html");

console.log("--- Sample Blog Page ---");
testSample(".next/server/app/blog/gst-billing-salon-guide.html");

console.log("--- Homepage ---");
testSample(".next/server/app/page.html");

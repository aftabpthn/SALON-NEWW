# Google Indexing Recovery & URL Inspection Plan

**Domain:** `https://aurashinecrm.com`  
**Current GSC Status:** 509 URLs under "Discovered – currently not indexed"  
**Validation Status:** Queued for validation (Started 17 Nov 2026)  
**Objective:** Systematically move URLs from "Discovered" to "Crawled & Indexed"  

---

## 1. Why "Discovered – currently not indexed" Occurred

Google discovered the 513 URLs via `sitemap.xml`, but postponed crawling because:
1. **Canonical signals instructed Google not to index:** 115 pages pointed their canonical tag to the homepage.
2. **Orphan architecture:** Most pages had $\le 1$ incoming link in the pre-rendered HTML; Google considered them detached from the site's main structure.
3. **Low initial quality score:** Sampled pages had under 100 words of generic text.

Now that these three root causes are eliminated in the static build, Google needs to re-evaluate the site.

---

## 2. Priority 1: High-Conversion Core URLs for Immediate Manual URL Inspection

In Google Search Console, submit these **Top 15 High-Priority URLs** one-by-one using the **URL Inspection Tool** -> **Request Indexing**. These pages drive direct commercial intent, backlinks, and link equity to the rest of the site:

| Priority | URL | Purpose / Intent |
| :--- | :--- | :--- |
| **P1-1** | `https://aurashinecrm.com/` | Primary Homepage & brand authority |
| **P1-2** | `https://aurashinecrm.com/best-salon-software-in-india` | High-intent ranking target ("best salon software in india") |
| **P1-3** | `https://aurashinecrm.com/platform` | Complete operating system architecture |
| **P1-4** | `https://aurashinecrm.com/pricing` | Commercial pricing transparency & plans |
| **P1-5** | `https://aurashinecrm.com/compare` | Competitive comparison & value proposition |
| **P1-6** | `https://aurashinecrm.com/features` | Main features index linking all 36 subfeatures |
| **P1-7** | `https://aurashinecrm.com/salon-pos-software` | High-volume commercial search keyword |
| **P1-8** | `https://aurashinecrm.com/salon-crm-software` | High-volume CRM search keyword |
| **P1-9** | `https://aurashinecrm.com/salon-booking-software` | High-volume booking software keyword |
| **P1-10** | `https://aurashinecrm.com/features/billing` | GST POS billing feature hub |
| **P1-11** | `https://aurashinecrm.com/features/appointments` | Online booking & calendar feature hub |
| **P1-12** | `https://aurashinecrm.com/salon-software` | National city directory hub |
| **P1-13** | `https://aurashinecrm.com/blog` | Blog archive hub linking all 83 articles |
| **P1-14** | `https://aurashinecrm.com/calculators` | Calculators index hub |
| **P1-15** | `https://aurashinecrm.com/glossary` | Industry glossary hub |

---

## 3. Priority 2: Key City Locations & High-Impact Solution Pages (Next 24–48 Hours)

Submit these regional and vertical hubs:

1. `https://aurashinecrm.com/salon-software/delhi`
2. `https://aurashinecrm.com/salon-software/mumbai`
3. `https://aurashinecrm.com/salon-software/bangalore`
4. `https://aurashinecrm.com/salon-software/hyderabad`
5. `https://aurashinecrm.com/salon-software/pune`
6. `https://aurashinecrm.com/beauty-salon-software`
7. `https://aurashinecrm.com/spa-management-software`
8. `https://aurashinecrm.com/hair-salon-software`
9. `https://aurashinecrm.com/owner-crm`
10. `https://aurashinecrm.com/staff-app`

---

## 4. Priority 3: Automated Crawl Validation by Googlebot (Next 3–14 Days)

Because the user initiated **"Validate Fix" on 17 November 2026** in Google Search Console:

1. **How Google Validation Works:**
   * Google starts by testing a small sample (typically 10–20 URLs) from the 509 list.
   * When Google fetches these URLs, it will now find:
     * **200 OK** instant response.
     * **Exact self-referential canonical tag** matching the URL.
     * **Unique Title & Description** (no longer default homepage title).
     * **Comprehensive 450+ word content** with valid JSON-LD schemas.
     * **60+ crawlable incoming internal links** in the HTML footer and navigation.
   * Once the sample passes, Google marks the validation as **"Passed"** and begins crawling and indexing the remaining URLs in bulk.
2. **Resubmitting the Sitemap:**
   * In GSC -> Sitemaps: Re-enter `sitemap.xml` and click **Submit** to refresh Google's timestamp of the sitemap.

---

## 5. Ongoing Monitoring Schedule

| Day | Action | Expected Observation |
| :--- | :--- | :--- |
| **Day 1** | Inspect Top 15 Priority URLs in GSC | Live test returns "URL is available to Google" with valid canonical. |
| **Day 3–5** | Check GSC "Crawl Stats" report | Spike in Googlebot Smartphone crawl requests per day. |
| **Day 7–10** | Monitor "Discovered – currently not indexed" | Graph begins declining as URLs transition to "Crawled – currently not indexed" or directly into "Indexed". |
| **Day 14–21** | Review Impressions in "Search Results" | Organic impressions start registering for long-tail salon terms, city queries, and feature workflows. |

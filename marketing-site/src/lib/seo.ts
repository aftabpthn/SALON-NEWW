import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

const SITE = SITE_URL;

/* ===== PAGE METADATA REGISTRY ===== */
export const PAGE_SEO: Record<string, Metadata> = {
  "/": {
    title: "AuraShine CRM — Salon CRM, POS & Booking Software for India",
    description:
      "Aura is a connected salon operating system. Run CRM, GST billing, online booking, staff payroll, inventory and finance from one platform — built for Indian salons.",
    keywords: [
      "salon software India", "salon CRM", "salon POS", "salon billing software",
      "salon management app", "salon booking software", "salon staff management",
      "GST billing salon", "salon inventory", "salon marketing automation",
      "best salon software India", "salon POS India",
    ],
    openGraph: {
      title: "AuraShine CRM — Salon CRM, POS & Booking Software for India",
      description:
        "Connected CRM, POS, pay-at-salon booking, staff and inventory for Indian salons. Request a tailored demo.",
      url: SITE,
      images: [{ url: "/og?path=/", width: 1200, height: 630 }],
      type: "website",
      locale: "en_IN",
      siteName: "Aura Salon CRM/POS",
    },
    twitter: {
      card: "summary_large_image",
      title: "AuraShine CRM — Salon CRM, POS & Booking Software for India",
      description:
        "Connected CRM, POS, booking, staff and inventory for Indian salons.",
      images: ["/og?path=/"],
    },
    alternates: {
      canonical: SITE,
      languages: { "en-IN": SITE, "hi-IN": `${SITE}?lang=hi` },
    },
  },

  "/platform": {
    title: "AuraShine CRM Platform — Salon Management System & Cloud OS",
    description:
      "Cloud-based salon management system connecting owner CRM, GST POS billing, online booking, staff rosters, inventory and multi-branch finance in India.",
    keywords: [
      "salon business management software",
      "web based salon software",
      "online salon management software",
      "multi branch salon software",
      "salon systems",
      "salon software programs",
    ],
    openGraph: {
      title: "AuraShine CRM Platform — Salon CRM, Booking & Inventory",
      description:
        "Owner CRM and POS, customer booking and staff operations connected around the same salon day.",
      url: `${SITE}/platform`,
      images: [{ url: "/og?path=platform", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "AuraShine CRM Platform — Salon CRM, Booking & Inventory",
      description: "Owner CRM, booking, staff and inventory connected.",
      images: ["/og?path=platform"],
    },
    alternates: {
      canonical: `${SITE}/platform`,
    },
  },

  "/owner-crm": {
    title: "Owner CRM & POS — Salon Client & Point of Sale System",
    description:
      "GST invoicing, split UPI payments, thermal printing, client 360 profiles, recipe inventory and finance engine for Indian salon and spa owners.",
    keywords: [
      "salon crm",
      "salon crm system",
      "crm for beauty salon",
      "salon client management",
      "salon pos system",
      "point of sale for salons",
    ],
    openGraph: {
      title: "Owner CRM & POS — Aura Salon CRM/POS",
      description: "GST-ready billing, client CRM, inventory and finance for salon owners.",
      url: `${SITE}/owner-crm`,
      images: [{ url: "/og?path=owner-crm", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Owner CRM & POS — Aura Salon CRM/POS",
      description: "GST-ready billing, client CRM, inventory for salon owners.",
      images: ["/og?path=owner-crm"],
    },
    alternates: {
      canonical: `${SITE}/owner-crm`,
    },
  },

  "/customer-app": {
    title: "Salon App — Online Appointment Booking & Client App",
    description:
      "Branded salon appointment booking app for discovery, stylist selection, 0% commission online booking, visit history and digital reminders.",
    keywords: [
      "salon app",
      "salon apps",
      "best salon app",
      "salon booking apps",
      "salon appointment app",
      "online salon booking app",
      "app for salon booking",
    ],
    openGraph: {
      title: "Customer App — Aura Salon CRM/POS",
      description: "Pay-at-salon booking, visit management, saved salons and read-only history.",
      url: `${SITE}/customer-app`,
      images: [{ url: "/og?path=customer-app", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Customer App — Aura Salon CRM/POS",
      description: "Pay-at-salon booking, visit management and read-only history.",
      images: ["/og?path=customer-app"],
    },
    alternates: {
      canonical: `${SITE}/customer-app`,
    },
  },

  "/staff-app": {
    title: "Staff App — Salon Payroll, Attendance & Commissions",
    description:
      "Biometric staff attendance, stylist shift rosters, automated commission tracking and salon payroll software for stylists and therapists.",
    keywords: [
      "salon payroll software",
      "salon staff commission software",
      "salon payroll and attendance software",
      "stylist scheduling app",
      "stylist app",
    ],
    openGraph: {
      title: "Staff App — Aura Salon CRM/POS",
      description: "Attendance, shift scheduling, commission tracking and performance dashboards.",
      url: `${SITE}/staff-app`,
      images: [{ url: "/og?path=staff-app", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Staff App — Aura Salon CRM/POS",
      description: "Attendance, scheduling, commissions and performance dashboards.",
      images: ["/og?path=staff-app"],
    },
    alternates: {
      canonical: `${SITE}/staff-app`,
    },
  },

  "/workflows": {
    title: "Connected Workflows — Salon Booking, POS & Staff",
    description:
      "See the end-to-end workflow from online booking through schedule, 5-second GST checkout, recipe inventory consumption and owner revenue reporting.",
    openGraph: {
      title: "Connected Workflows — Aura Salon CRM/POS",
      description: "Booking to billing to staff to inventory — all connected.",
      url: `${SITE}/workflows`,
      images: [{ url: "/og?path=workflows", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Connected Workflows — Aura Salon CRM/POS",
      description: "Booking, billing, staff and inventory all connected.",
      images: ["/og?path=workflows"],
    },
    alternates: {
      canonical: `${SITE}/workflows`,
    },
  },

  "/pricing": {
    title: "Salon Software Price in India — Plans from ₹999/month",
    description:
      "Transparent salon software price: Starter ₹999/mo, Growth ₹2,499/mo & Enterprise with 0% booking commission, GST POS and 100% free migration in India.",
    keywords: [
      "salon software price",
      "easy salon software price",
      "best salon software for small salon",
      "best salon software for small business",
      "salon software for independent stylist",
    ],
    openGraph: {
      title: "AuraShine CRM Pricing — Salon Software Plans from ₹999/month",
      description: "Starter ₹999/mo, Growth ₹2,499/mo, Enterprise proposal-based. Discuss trial access.",
      url: `${SITE}/pricing`,
      images: [{ url: "/og?path=pricing", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "AuraShine CRM Pricing — Plans from ₹999/month",
      description: "Starter ₹999/mo, Growth ₹2,499/mo, Enterprise custom.",
      images: ["/og?path=pricing"],
    },
    alternates: {
      canonical: `${SITE}/pricing`,
    },
  },

  "/features": {
    title: "AuraShine CRM Features — Booking, POS, CRM & Inventory",
    description:
      "All-in-one salon platform: smart booking, 5-sec GST billing, client 360 CRM, staff biometric payroll, recipe inventory, WhatsApp marketing and finance.",
    openGraph: {
      title: "AuraShine CRM Features — Complete Salon Platform",
      description: "Booking, POS, CRM, staff, inventory, marketing and finance.",
      url: `${SITE}/features`,
      images: [{ url: "/og?path=features", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "AuraShine CRM Features — Complete Salon Platform",
      description: "Booking, POS, CRM, staff, inventory, marketing and finance.",
      images: ["/og?path=features"],
    },
    alternates: {
      canonical: `${SITE}/features`,
    },
  },

  "/about": {
    title: "About Aura — Built for Indian Salons & Spas",
    description:
      "Aura was built for how Indian salons actually run: 5-sec GST billing, split UPI payments, multi-branch control, staff rosters and client retention.",
    openGraph: {
      title: "About Aura — Built for Indian Salons",
      description: "Understanding how Indian salons actually run.",
      url: `${SITE}/about`,
      images: [{ url: "/og?path=about", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "About Aura — Built for Indian Salons",
      description: "Built by people who understand salon operations.",
      images: ["/og?path=about"],
    },
    alternates: {
      canonical: `${SITE}/about`,
    },
  },

  "/demo": {
    title: "Request a Demo — See Aura Salon Software in Action",
    description:
      "Request a personalized 15-minute walkthrough of Aura Salon OS tailored to your salon, spa or clinic workflow in Mumbai, Pune, Bengaluru or pan-India.",
    openGraph: {
      title: "Request a Demo — Aura Salon CRM/POS",
      description: "A focused walkthrough of Aura for your salon workflow.",
      url: `${SITE}/demo`,
      images: [{ url: "/og?path=demo", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Request a Demo — Aura Salon CRM/POS",
      description: "A focused salon workflow walkthrough.",
      images: ["/og?path=demo"],
    },
    alternates: {
      canonical: `${SITE}/demo`,
    },
  },

  "/contact": {
    title: "Contact Aura — Salon Software Support & Sales",
    description:
      "Contact the Aura team for salon software demos, data migration, support, API integrations and partnership enquiries across India.",
    openGraph: {
      title: "Contact Aura — Salon Software Support",
      description: "Questions, demos, support — reach our team.",
      url: `${SITE}/contact`,
      images: [{ url: "/og?path=contact", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Contact Aura — Get in Touch",
      description: "Questions, demos, support — reach our team.",
      images: ["/og?path=contact"],
    },
    alternates: {
      canonical: `${SITE}/contact`,
    },
  },

  "/blog": {
    title: "AuraShine CRM Blog — Salon Business Tips & Growth Guides",
    description:
      "Practical business guides for salon owners: boost revenue, retain stylists, automate 5-sec GST billing and run marketing in India.",
    openGraph: {
      title: "AuraShine CRM Blog — Salon Business Insights",
      description: "Practical guides for salon owners on revenue, staff, GST and marketing.",
      url: `${SITE}/blog`,
      images: [{ url: "/og?path=blog", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "AuraShine CRM Blog — Salon Business Insights",
      description: "Practical guides for salon owners.",
      images: ["/og?path=blog"],
    },
    alternates: {
      canonical: `${SITE}/blog`,
    },
  },

  "/faq": {
    title: "Frequently Asked Questions — Aura Salon Software",
    description:
      "Answers about Aura: pricing, GST billing, UPI QR payments, biometric staff attendance, 0% commission online booking and free migration.",
    openGraph: {
      title: "FAQ — Aura Salon CRM/POS",
      description: "Answers about pricing, features, setup and security.",
      url: `${SITE}/faq`,
      images: [{ url: "/og?path=faq", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "FAQ — Aura Salon CRM/POS",
      description: "Answers about pricing, features, setup and security.",
      images: ["/og?path=faq"],
    },
    alternates: {
      canonical: `${SITE}/faq`,
    },
  },

  "/customers": {
    title: "AuraShine CRM Customers & Salon Evidence Framework",
    description:
      "Discover how salons, spas & beauty parlours scale with Aura: verified workflows, measured outcomes, 5-sec GST billing and 0% booking commission.",
    openGraph: {
      title: "AuraShine CRM Proof Framework — Evidence Before Claims",
      description: "How Aura qualifies customer evidence before publishing it.",
      url: `${SITE}/customers`,
      images: [{ url: "/og?path=customers", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "AuraShine CRM Proof Framework — Evidence Before Claims",
      description: "Customer evidence is published only after approval.",
      images: ["/og?path=customers"],
    },
    alternates: {
      canonical: `${SITE}/customers`,
    },
  },
};

/* ===== BLOG POST SEO ===== */
export function getBlogPostSEO(slug: string, title: string, excerpt: string, date: string, category: string): Metadata {
  const displayTitle = title.length > 58 ? title.slice(0, 55).replace(/[,: -]+$/, "") : title;
  const displayDesc = excerpt.length > 155 ? excerpt.slice(0, 152).replace(/[,: -]+$/, "") + "..." : excerpt;
  return {
    title: displayTitle,
    description: displayDesc,
    keywords: [
      `salon ${category.toLowerCase()}`, "salon tips India", "salon business guide",
      "salon software tips", title.split(" ").slice(0, 5).join(" ").toLowerCase(),
    ],
    openGraph: {
      title,
      description: excerpt,
      type: "article",
      publishedTime: date,
      tags: [category, "salon", "India"],
      url: `${SITE}/blog/${slug}`,
      images: [{ url: "/og?path=blog", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: excerpt,
      images: ["/og?path=blog"],
    },
    alternates: {
      canonical: `${SITE}/blog/${slug}`,
    },
  };
}

/* ===== FEATURE PAGE SEO ===== */
export function getFeaturePageSEO(slug: string): Metadata {
  const FEATURES: Record<string, { title: string; description: string; keywords: string[] }> = {
    appointments: {
      title: "Salon Scheduling Software & Appointment Booking System",
      description: "Salon appointment scheduling software with slot guidance, waitlists, QR check-ins and 0% commission online booking for Indian salons.",
      keywords: [
        "salon scheduling software",
        "salon appointment software",
        "salon appointment scheduling software",
        "salon booking system",
        "online booking system for salons",
        "salon calendar software",
      ],
    },
    billing: {
      title: "Salon Billing Software & GST POS System",
      description: "5-second salon billing software with GST-ready invoicing, HSN/SAC codes, split UPI/card/cash payments, thermal printing and daily closing.",
      keywords: [
        "salon billing software",
        "gst billing software for salon",
        "billing software for beauty salon",
        "salon point of sale software",
        "salon till software",
        "pos system for beauty salon",
      ],
    },
    "client-crm": {
      title: "Salon CRM Software, Memberships & Client Profiles",
      description: "Salon client software with visit history, formulas, consent, loyalty wallets, salon membership tracking & WhatsApp follow-ups.",
      keywords: [
        "salon membership software",
        "salon client software",
        "salon customer management",
        "crm for hair salon",
        "salon record keeping software",
      ],
    },
    compliance: {
      title: "Staff Compliance & Payroll Calculation for Salons",
      description: "Automate PF, ESI, TDS, professional tax, gratuity and bonus calculation records for salon owners and accountants across India.",
      keywords: [
        "salon staff compliance software",
        "salon pf esi payroll india",
        "salon tds gratuity calculation",
      ],
    },
    finance: {
      title: "Salon Finance Engine, Daily Closing & GST Reports",
      description: "Daily cash drawer closing, expense tracking, balance sheet, profit intelligence & GST-ready reports for Indian salons and spas.",
      keywords: [
        "salon accounting software india",
        "salon daily closing report",
        "salon gst reports software",
        "salon profit intelligence",
      ],
    },
    inventory: {
      title: "Salon Inventory Management Software & Stock Control",
      description: "Salon inventory management software with batch tracking, FIFO costing, expiry alerts, reorder alerts & recipe wastage records.",
      keywords: [
        "salon inventory management software",
        "salon inventory app",
        "salon stock management",
        "salon inventory system",
        "hair salon inventory management",
      ],
    },
    "marketing-ai": {
      title: "WhatsApp Automation & Marketing Software for Salons",
      description: "Automated WhatsApp reminders, birthday campaigns, message templates and win-back workflows for Indian salons and spas.",
      keywords: [
        "whatsapp automation for salon",
        "salon marketing software",
        "salon retention software",
        "whatsapp reminders for salon",
      ],
    },
    "staff-management": {
      title: "Salon Staff Attendance, Roster & Commission Software",
      description: "Face/biometric attendance, shift scheduling, commission tracking, payroll processing and performance dashboards.",
      keywords: [
        "salon staff management software",
        "salon biometric attendance",
        "salon commission tracking",
        "salon shift roster software",
      ],
    },
    "white-label": {
      title: "White Label Salon Software for Chains & Franchises",
      description: "White-label the customer booking portal with your salon's logo, domain, colors and brand identity — Enterprise plan.",
      keywords: [
        "white label salon software",
        "salon franchise software india",
        "custom branded salon app",
      ],
    },
  };

  const data = FEATURES[slug];
  if (!data) return {};

  return {
    title: data.title,
    description: data.description,
    keywords: data.keywords,
    openGraph: {
      title: data.title,
      description: data.description,
      url: `${SITE}/features/${slug}`,
      images: [{ url: `/og?path=features`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: data.title,
      description: data.description,
      images: ["/og?path=features"],
    },
    alternates: {
      canonical: `${SITE}/features/${slug}`,
    },
  };
}

/* ===== JSON-LD: Organization ===== */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "AuraShine Infotech",
  alternateName: ["AuraShine CRM", "Aura Salon OS", "Aura"],
  url: "https://aurashineinfotech.com/",
  logo: `${SITE}/logo.webp`,
  brand: {
    "@type": "Brand",
    name: "AuraShine CRM",
    alternateName: ["Aura Salon OS", "Aura"],
    url: SITE,
  },
  sameAs: [
    SITE,
    "https://share.google/f6wMEZ4ptRHRQnu5v",
    "https://www.capterra.com/p/10297498/aurashine-crm/",
    "https://www.getapp.co.uk/software/2408803/aurashine-crm",
    "https://www.softwareadvice.com.au/software/804809/aurashine-crm",
    "https://www.softwaresuggest.com/aurashinecrm",
    "https://www.g2.com/products/aurashine-crm/reviews",
    "https://www.linkedin.com/company/aurashineinfotech/",
    "https://aurashineinfotech.com/",
  ],
  description:
    "AuraShine Infotech is the parent company behind AuraShine CRM (aurashinecrm.com), an Indian cloud salon management, GST POS billing, 0% commission online booking, and WhatsApp CRM software built for salons, beauty parlours, spas, and clinics across India.",
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  knowsAbout: [
    "Salon Software",
    "Salon POS Software",
    "Salon CRM Software",
    "GST Billing Software for Salons",
    "Spa Management Software",
  ],
  email: "info@aurashinecrm.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office No. 187, Ground Floor, Raghuleela Mall, Boraspada Road, Kandivali West",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
};

/* ===== JSON-LD: WebSite ===== */
export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  name: "AuraShine CRM",
  alternateName: ["Aura Salon OS", "AuraShine Infotech"],
  url: SITE,
  inLanguage: "en-IN",
  publisher: {
    "@id": `${SITE}/#organization`,
  },
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE}/blog?search={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

/* ===== JSON-LD: SoftwareApplication (enhanced) ===== */
export const softwareAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE}/#software`,
  name: "AuraShine CRM",
  alternateName: ["Aura Salon OS", "Aura Salon Software", "Aura"],
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Salon Management, POS & CRM Software",
  operatingSystem: "Web, Windows, macOS, iOS, Android",
  inLanguage: "en-IN",
  creator: {
    "@id": `${SITE}/#organization`,
  },
  publisher: {
    "@id": `${SITE}/#organization`,
  },
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  description:
    "Connected CRM, 5-second GST POS, 0% commission booking, biometric staff attendance and payroll, recipe inventory, and multi-branch finance for Indian salons.",
  url: SITE,
  offers: [
    {
      "@type": "AggregateOffer",
      lowPrice: "999",
      highPrice: "2499",
      priceCurrency: "INR",
      offerCount: 3,
      offers: [
        {
          "@type": "Offer",
          name: "Starter",
          price: "999",
          priceCurrency: "INR",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: "999",
            priceCurrency: "INR",
            billingDuration: "P1M",
          },
          description: "For single-branch salons — CRM, booking, POS, basic reports",
        },
        {
          "@type": "Offer",
          name: "Growth",
          price: "2499",
          priceCurrency: "INR",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: "2499",
            priceCurrency: "INR",
            billingDuration: "P1M",
          },
          description: "Up to 5 branches — Staff OS, inventory, marketing, finance, Customer 360",
        },
        {
          "@type": "Offer",
          name: "Enterprise",
          price: "0",
          priceCurrency: "INR",
          description: "Custom pricing for unlimited branches — white label, compliance, franchise management",
        },
      ],
    },
  ],
  featureList: [
    "Smart Booking & Appointments",
    "GST-Ready POS & Billing",
    "Client CRM with 360 View",
    "Staff Attendance & Payroll",
    "Inventory Management",
    "Marketing Automation",
    "Finance Engine & Balance Sheet",
    "Multi-Branch Operations",
    "Online Booking Portal",
    "Customer Mobile App",
    "Staff Mobile App",
    "Message Workflow Preparation",
  ],
};

/* ===== JSON-LD: BreadcrumbList ===== */
export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE}${item.url}`,
    })),
  };
}

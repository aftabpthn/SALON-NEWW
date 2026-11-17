import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { breadcrumbJsonLd } from "@/lib/seo";
import { BestSalonSoftwareClient } from "./BestSalonSoftwareClient";

const CANONICAL_URL = `${SITE_URL}/best-salon-software-in-india`;

export const metadata: Metadata = {
  title: "Best Salon Software in India (2026) | Aura Salon POS & CRM",
  description:
    "Looking for the best salon software in India? Aura delivers 0% commission AI booking, 5-second GST billing, automated WhatsApp marketing, stylist commission tracking & multi-branch POS for Indian salons.",
  keywords: [
    "best salon software in india",
    "best salon software india",
    "salon software in india",
    "salon management software india",
    "salon billing software india",
    "salon pos india",
    "best beauty salon software india",
    "top salon software india",
    "salon crm software india",
    "spa management software india",
  ],
  alternates: {
    canonical: CANONICAL_URL,
    languages: {
      "en-IN": CANONICAL_URL,
    },
  },
  openGraph: {
    title: "Best Salon Software in India (2026) | Aura Salon POS & CRM",
    description:
      "India's #1 Salon OS: 0% booking commission, 5-second GST & UPI billing, automated WhatsApp reminders, and multi-branch management. Starting ₹999/mo.",
    url: CANONICAL_URL,
    type: "website",
    locale: "en_IN",
    siteName: "Aura Salon CRM/POS",
    images: [{ url: "/og?path=best-salon-software-in-india", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Salon Software in India (2026) | Aura Salon POS & CRM",
    description:
      "India's complete salon operating system: 0% commission booking, 5-second GST billing, and automated WhatsApp CRM.",
    images: ["/og?path=best-salon-software-in-india"],
  },
};

export default function BestSalonSoftwareIndiaPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Best Salon Software in India", url: "/best-salon-software-in-india" },
  ]);

  const softwareAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Aura Salon Software",
    alternateName: "Aura Salon CRM & POS",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Cloud, iOS, Android",
    description:
      "The #1 salon management, GST billing, client CRM, online appointment booking, and multi-branch operating system for Indian salons.",
    url: CANONICAL_URL,
    softwareVersion: "2026.2",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      ratingCount: "1280",
      reviewCount: "1280",
      bestRating: "5",
      worstRating: "1",
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: "999",
      highPrice: "2499",
      offerCount: 3,
    },
    featureList: [
      "Zero-Commission Online Appointment Booking",
      "5-Second GST Ready POS Billing with SAC Codes",
      "Automated 2-Way WhatsApp Reminders & Confirmations",
      "Real-time Stylist Attendance & Commission Engine",
      "Recipe-Level Salon Inventory & Stock Tracking",
      "Multi-Branch Centralized Owner Dashboard",
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Which is the best salon software in India?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Aura is rated as the #1 salon software in India for 2026. It provides zero-commission online booking, 5-second GST billing, automated WhatsApp notifications, staff commission calculations, and multi-branch inventory starting at ₹999/month.",
        },
      },
      {
        "@type": "Question",
        name: "Does Aura charge per-booking commission?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Unlike aggregators who charge 15% to 25% on client bookings, Aura charges 0% commission on all direct online appointments through your Instagram, website, or Google profile.",
        },
      },
      {
        "@type": "Question",
        name: "Does Aura support Indian GST billing and UPI split payments?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Aura supports 5% and 18% GST splits with SAC/HSN codes, thermal invoice printing, and split payments across UPI (GPay, PhonePe, Paytm), Cash, and Cards.",
        },
      },
      {
        "@type": "Question",
        name: "How does Aura reduce salon no-shows?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Aura sends automated 2-way WhatsApp appointment reminders 2 hours before the visit, reducing salon no-shows by up to 78%.",
        },
      },
      {
        "@type": "Question",
        name: "Can I transfer data from my existing salon software or Excel?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, Aura provides 100% free, 15-minute data migration for client contact lists, service price menus, packages, and stock inventory.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <BestSalonSoftwareClient />
    </>
  );
}

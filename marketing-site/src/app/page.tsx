import { Metadata } from "next";
import HomePageClient from "./HomePageClient";
import { breadcrumbJsonLd, softwareAppJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aura — #1 Salon Software in India | POS, CRM & Booking",
  description:
    "India's #1 salon software for salons, spas and beauty parlours: 5-sec GST billing, 0% commission booking and WhatsApp CRM in Mumbai, Pune and India.",
  keywords: [
    "salon software india",
    "best salon software india 2027",
    "salon pos software 2027",
    "salon pos software",
    "salon crm software",
    "beauty parlour billing software",
    "ladies beauty parlour software",
    "salon software mumbai",
    "salon software pune",
    "salon software bangalore",
    "salon software maharashtra",
    "spa management software india",
    "skin clinic software india",
    "dermatology clinic emr software",
    "salon booking app india",
    "gst billing software for salon",
    "salon biometric staff attendance",
    "all in one salon software india",
    "zero commission salon booking software",
    "cloud salon pos india",
    "salon management system india",
    "multi branch salon software",
  ],
  openGraph: {
    title: "Aura — #1 Salon Software in India | POS, CRM & Booking",
    description:
      "Connected CRM, 5-second GST POS, pay-at-salon booking, biometric staff payroll and recipe inventory for salons across Mumbai, Pune, Bengaluru & pan-India.",
    url: SITE_URL,
    images: [{ url: "/og?path=/", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aura — #1 Salon Software in India | POS, CRM & Booking",
    description:
      "Connected CRM, GST POS, booking, staff and inventory for Indian salons, beauty parlours, spas & clinics.",
    images: ["/og?path=/"],
  },
  alternates: {
    canonical: SITE_URL,
  },
};

const homeFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Which is the #1 salon, spa, and beauty parlour software in India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Aura Salon OS is built for Indian hair salons, ladies beauty parlours, spas, barbershops, nail studios, and skin/dermatology clinics across Mumbai, Pune, Maharashtra, Bengaluru, Delhi NCR, and 85+ cities. It connects 5-second GST POS billing, 0% commission online booking, automated 2-way WhatsApp CRM, biometric staff payroll, and gram-level recipe inventory.",
      },
    },
    {
      "@type": "Question",
      name: "Does Aura support Indian GST invoicing, split UPI QR payments, and Tally export?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Aura supports 5% and 18% GST slabs, HSN/SAC codes, split checkout across UPI (GPay, PhonePe, Paytm, Razorpay), cards, cash, loyalty wallets, and prepaid packages, plus 58mm/80mm thermal receipt printers and Tally Prime GST accounting exports.",
      },
    },
    {
      "@type": "Question",
      name: "How does Aura compare to marketplace apps and legacy salon POS tools in India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Unlike marketplace apps that charge 15%–25% commission on bookings or legacy tools that require complex setup, Aura charges 0% booking commission, deploys in 15 minutes with 100% free data migration from Excel or legacy POS, and works across Windows PC, Mac, iPad, Android tablets, and iOS/Android mobile apps.",
      },
    },
  ],
};

export default function HomePage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", url: "/" },
  ]);
  return (
    <>
      <HomePageClient />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }} />
    </>
  );
}

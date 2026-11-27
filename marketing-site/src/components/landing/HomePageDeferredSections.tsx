"use client";

import dynamic from "next/dynamic";
import { ScrollRevealInitializer } from "@/components/ui/ScrollRevealInitializer";

// Code-split below-the-fold sections to keep initial desktop & mobile hydration TBT < 50ms.
// Interactive-only widgets use ssr: false to avoid bloating the raw HTML payload (>700KB),
// while SEO-critical text, FAQs, and internal link sections stay SSR-rendered.
const MobileCompactExperience = dynamic(() => import("@/components/landing/MobileCompactExperience").then((m) => m.MobileCompactExperience), { ssr: false });
const TrustStrip = dynamic(() => import("@/components/landing/TrustStrip").then((m) => m.TrustStrip));
const ValuePillarsSection = dynamic(() => import("@/components/landing/ValuePillarsSection").then((m) => m.ValuePillarsSection));
const IndustriesGridSection = dynamic(() => import("@/components/landing/IndustriesGridSection").then((m) => m.IndustriesGridSection));
const VideoDemo = dynamic(() => import("@/components/landing/VideoDemo").then((m) => m.VideoDemo), { ssr: false });
const ProblemSection = dynamic(() => import("@/components/landing/ProblemSection").then((m) => m.ProblemSection));
const ProductFeatures = dynamic(() => import("@/components/landing/ProductFeatures").then((m) => m.ProductFeatures));
const AdvancedFeatures = dynamic(() => import("@/components/landing/AdvancedFeatures").then((m) => m.AdvancedFeatures));
const AnalyticsAndPlatform = dynamic(() => import("@/components/landing/AnalyticsAndPlatform").then((m) => m.AnalyticsAndPlatform));
const FeatureDirectoryPills = dynamic(() => import("@/components/landing/FeatureDirectoryPills").then((m) => m.FeatureDirectoryPills));
const POSSandbox = dynamic(() => import("@/components/landing/POSSandbox").then((m) => m.POSSandbox), { ssr: false });
const ROICalculator = dynamic(() => import("@/components/landing/ROICalculator").then((m) => m.ROICalculator), { ssr: false });
const Testimonials = dynamic(() => import("@/components/landing/Testimonials").then((m) => m.Testimonials));
const InteractiveFAQ = dynamic(() => import("@/components/landing/InteractiveFAQ").then((m) => m.InteractiveFAQ));
const AppDownloadSection = dynamic(() => import("@/components/landing/AppDownloadSection").then((m) => m.AppDownloadSection), { ssr: false });
const LeadCallbackSection = dynamic(() => import("@/components/landing/LeadCallbackSection").then((m) => m.LeadCallbackSection), { ssr: false });
const CityDirectorySection = dynamic(() => import("@/components/landing/CityDirectorySection").then((m) => m.CityDirectorySection));
const CTASection = dynamic(() => import("@/components/landing/CTASection").then((m) => m.CTASection));

export function HomePageDeferredSections() {
  return (
    <>
      <ScrollRevealInitializer />
      
      {/* 📱 Mobile Exclusive Compact View: Short, simple, tiny swipeable cards */}
      <MobileCompactExperience />

      {/* 💻 Desktop View: 100% Unchanged (hidden on mobile) */}
      <div className="hidden md:block">
        <TrustStrip />
        <ValuePillarsSection />
        <IndustriesGridSection />
        <VideoDemo />
        <ProblemSection />
        <ProductFeatures />
        <AdvancedFeatures />
        <AnalyticsAndPlatform />
        <FeatureDirectoryPills />
        <POSSandbox />
        <ROICalculator />
        <Testimonials />
        <AppDownloadSection />
        <InteractiveFAQ />
        <LeadCallbackSection />
        <CityDirectorySection />
        <CTASection />
      </div>
    </>
  );
}

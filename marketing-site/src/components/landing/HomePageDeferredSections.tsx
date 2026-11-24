"use client";

import dynamic from "next/dynamic";
import { ValuePillarsSection } from "@/components/landing/ValuePillarsSection";
import { TrustStrip } from "@/components/landing/TrustStrip";
import { IndustriesGridSection } from "@/components/landing/IndustriesGridSection";
import { ProblemSection } from "@/components/landing/ProblemSection";
import { FeatureDirectoryPills } from "@/components/landing/FeatureDirectoryPills";
import { ScrollRevealInitializer } from "@/components/ui/ScrollRevealInitializer";
import { MobileCompactExperience } from "@/components/landing/MobileCompactExperience";

// Code-split below-the-fold sections to keep initial desktop hydration TBT < 50ms while preserving full SSR HTML for SEO
const VideoDemo = dynamic(() => import("@/components/landing/VideoDemo").then((m) => m.VideoDemo));
const ProductFeatures = dynamic(() => import("@/components/landing/ProductFeatures").then((m) => m.ProductFeatures));
const AdvancedFeatures = dynamic(() => import("@/components/landing/AdvancedFeatures").then((m) => m.AdvancedFeatures));
const AnalyticsAndPlatform = dynamic(() => import("@/components/landing/AnalyticsAndPlatform").then((m) => m.AnalyticsAndPlatform));
const POSSandbox = dynamic(() => import("@/components/landing/POSSandbox").then((m) => m.POSSandbox));
const ROICalculator = dynamic(() => import("@/components/landing/ROICalculator").then((m) => m.ROICalculator));
const Testimonials = dynamic(() => import("@/components/landing/Testimonials").then((m) => m.Testimonials));
const InteractiveFAQ = dynamic(() => import("@/components/landing/InteractiveFAQ").then((m) => m.InteractiveFAQ));
const AppDownloadSection = dynamic(() => import("@/components/landing/AppDownloadSection").then((m) => m.AppDownloadSection));
const LeadCallbackSection = dynamic(() => import("@/components/landing/LeadCallbackSection").then((m) => m.LeadCallbackSection));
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

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { CTA_LINKS } from "@/lib/constants";

export function FloatingConversionDock() {
  const { t } = useLanguage();
  const pathname = usePathname();

  // Don't show the conversion dock if already on trial, signup, or demo
  if (pathname === "/trial" || pathname === "/signup" || pathname === "/demo") {
    return null;
  }

  return (
    <div className="fixed bottom-[max(1.5rem,calc(env(safe-area-inset-bottom)+1.5rem))] right-6 z-[990] hidden sm:block">
      <Link href={CTA_LINKS.trial} aria-label="Start Aura 7-day free trial" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-aura-primary px-5 text-xs font-bold text-white shadow-lg transition-colors hover:bg-aura-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aura-primary">
        Start Free Trial
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

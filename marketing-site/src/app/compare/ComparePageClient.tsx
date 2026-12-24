"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, X, Sparkles, ArrowRight, ShieldCheck, Zap, HeartHandshake, PhoneCall, Layers, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GridBackground } from "@/components/ui/GridBackground";
import { CTA_LINKS } from "@/lib/constants";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

const COMPARISON_POINTS = [
  {
    category: "Operations & Daily Front Desk",
    features: [
      {
        name: "All-in-One Connected Operating System",
        auraDesc: "POS Billing, Smart Online Booking, Staff Rosters, Client CRM & Inventory completely connected in one single screen.",
        othersDesc: "Disconnected spreadsheets or 3-4 fragmented apps that don't talk to each other, causing double-entry and sync errors.",
        auraBenefit: "Saves 2.5 hours every day on front desk admin tasks.",
      },
      {
        name: "Zero-Commission Online Bookings",
        auraDesc: "100% of your booking money stays with you. Pay-at-salon option, direct WhatsApp confirmation, and zero cut per client.",
        othersDesc: "Charge 15% - 25% commission on new marketplace appointments or deduct recurring per-booking fees.",
        auraBenefit: "Zero commission leakage — keep 100% of your earnings.",
      },
      {
        name: "3-Click High-Speed POS & GST Billing",
        auraDesc: "Fast checkout built for rush hours. Split payments (Cash + UPI + Card + Wallet), HSN/SAC auto-tax, and instant thermal printing.",
        othersDesc: "Complex, laggy checkout flows with 6-8 screens, manual GST calculations, and no split payment support.",
        auraBenefit: "Fast checkout in under 30 seconds with 100% GST compliance.",
      },
    ],
  },
  {
    category: "Team, Payroll & Transparency",
    features: [
      {
        name: "Real-Time Stylist App & Commission Tracking",
        auraDesc: "Stylists view their live service turn, daily tips, and transparent commissions in real-time on their personal mobile app.",
        othersDesc: "End-of-month manual Excel calculation disputes, lack of staff trust, and hidden service deductions.",
        auraBenefit: "Zero payroll disputes and higher stylist retention.",
      },
      {
        name: "Integrated Biometric & Facial Attendance",
        auraDesc: "Automated clock-in with geo-fencing and biometric sync, directly feeding attendance into end-of-month payroll.",
        othersDesc: "Manual paper registers prone to proxy attendance, buddy punching, and inaccurate overtime hours.",
        auraBenefit: "Accurate shift records with automated salary slips.",
      },
    ],
  },
  {
    category: "Client Retention & Growth",
    features: [
      {
        name: "Automated 2-Way WhatsApp Marketing",
        auraDesc: "Smart reminders, birthday offers, review collections, and lapsed client win-backs sent directly on WhatsApp.",
        othersDesc: "Expensive SMS marketing that clients ignore, or zero automated re-engagement workflows.",
        auraBenefit: "Reduces client no-shows by 78% and boosts repeat visits.",
      },
      {
        name: "Client 360 Memory & Patch-Test Dossiers",
        auraDesc: "Store color formulas, allergic reactions, past visit photos, and preferences right in the client profile.",
        othersDesc: "Only basic phone number storage without clinical/color history or client preference memory.",
        auraBenefit: "Personalized luxury experience that keeps clients loyal.",
      },
    ],
  },
  {
    category: "Support & Setup Experience",
    features: [
      {
        name: "100% Free Guided Data Migration",
        auraDesc: "Our dedicated salon team migrates all your past clients, services, pricing, and history with zero front desk downtime.",
        othersDesc: "Leaves you to manually re-type thousands of client details into empty spreadsheets or charges hefty onboarding fees.",
        auraBenefit: "Switch in 24 hours without losing a single client record.",
      },
      {
        name: "Dedicated WhatsApp & Call Support",
        auraDesc: "Real human salon specialists available on WhatsApp & phone with rapid response during your salon operational hours.",
        othersDesc: "Slow bot email ticketing with 48-72 hour response times when your billing machine is stuck.",
        auraBenefit: "Immediate front-desk peace of mind when you need it most.",
      },
    ],
  },
];

export function ComparePageClient() {
  return (
    <div className="overflow-x-clip">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#FFFDFB_0%,#F8F4FF_42%,#ECE4FF_100%)] pb-8 pt-8 sm:pb-16 sm:pt-10 md:pb-24 lg:pt-28">
        <GridBackground className="opacity-25" />
        <div className="absolute -left-24 top-24 h-80 w-80 rounded-full bg-[var(--aura-purple)]/12 blur-3xl" aria-hidden="true" />
        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#B89CFF]/20 blur-3xl" aria-hidden="true" />

        <Container size="narrow" className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--aura-purple)]/15 bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[.14em] text-[var(--aura-purple)] shadow-sm backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Why Salons Switch To Aura
            </span>
            <h1 className="text-balance text-[clamp(2.2rem,5.5vw,3.8rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-[var(--aura-heading)]">
              Built for Real Salons. <br />
              <span className="bg-gradient-to-r from-[#5D3FC2] via-[#7B57EA] to-[#2D176F] bg-clip-text text-transparent">
                Not Generic Spreadsheets.
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--aura-body)] md:text-lg">
              Compare how Aura&apos;s unified salon operating system protects your revenue, saves front desk hours, and keeps stylists happy compared to conventional generic software.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <LiquidButton asChild size="lg" className="rounded-full bg-[var(--aura-purple)] px-8 text-white font-bold hover:bg-[var(--aura-purple-hover)] shadow-lg">
                <Link href={CTA_LINKS.demo}>
                  Book a Free Demo Walkthrough
                  <ArrowRight className="h-4 w-4 ml-1.5" />
                </Link>
              </LiquidButton>
              <Link
                href="/pricing"
                className="inline-flex h-11 items-center justify-center rounded-full border border-white/80 bg-white/80 px-6 text-sm font-semibold text-[var(--aura-heading)] shadow-sm hover:bg-white transition-all"
              >
                See Transparent Pricing
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Comparison Grid Section */}
      <section className="relative bg-white py-8 sm:py-16 md:py-24">
        <Container size="wide">
          {/* Quick Pillar Highlights */}
          <div className="mb-6 sm:mb-14 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-emerald-100 bg-emerald-50/40 p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500 text-white mb-4">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-emerald-950">Zero Friction Simplicity</h3>
              <p className="mt-2 text-sm text-emerald-900/75 leading-relaxed">
                Anyone on your team can learn billing and appointment handling in under 15 minutes without technical training.
              </p>
            </div>

            <div className="rounded-3xl border border-purple-100 bg-purple-50/40 p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--aura-purple)] text-white mb-4">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-purple-950">100% Revenue Protection</h3>
              <p className="mt-2 text-sm text-purple-900/75 leading-relaxed">
                No commission on your client bookings, no hidden marketplace charges, and complete control over client data.
              </p>
            </div>

            <div className="rounded-3xl border border-blue-100 bg-blue-50/40 p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white mb-4">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-blue-950">Dedicated Human Support</h3>
              <p className="mt-2 text-sm text-blue-900/75 leading-relaxed">
                Direct WhatsApp and call support with dedicated migration managers who import all your existing records for free.
              </p>
            </div>
          </div>

          {/* Product Screens Strip */}
          <div className="mb-12 grid gap-6 md:grid-cols-2">
            {[
              {
                src: "/media/screenshots/invoice-details.png",
                caption: "5-Second GST Billing & Split UPI Checkout",
                alt: "AuraShine CRM GST invoice details and split payment POS screen",
              },
              {
                src: "/media/screenshots/reschedule-booking.png",
                caption: "1-Tap Rescheduling & Zero-Commission Booking",
                alt: "AuraShine CRM appointment rescheduling and calendar screen",
              },
            ].map((item) => (
              <figure key={item.src} className="overflow-hidden rounded-3xl border border-[var(--aura-border)] bg-[var(--aura-off-white)] shadow-xs">
                <div className="relative aspect-[16/10] w-full bg-white">
                  <Image src={item.src} alt={item.alt} fill loading="lazy" sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-top" />
                </div>
                <figcaption className="px-5 py-3 text-xs font-semibold text-[var(--aura-heading)] border-t border-[var(--aura-border)] bg-white">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Detailed Side-by-Side Comparison */}
          <div className="overflow-hidden rounded-3xl border border-[var(--aura-border)] shadow-[var(--aura-shadow-md)] bg-white">
            {/* Table Header */}
            <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[var(--aura-border)] bg-[#FAF8FF]">
              <div className="p-5 md:col-span-4 flex items-center">
                <span className="text-sm font-bold uppercase tracking-wider text-[var(--aura-muted)]">
                  Feature &amp; Operational Capability
                </span>
              </div>
              <div className="p-5 md:col-span-4 bg-[var(--aura-purple)]/5 border-l border-r border-[var(--aura-border)] flex items-center justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--aura-purple)] text-white px-3 py-0.5 text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="h-3 w-3" /> Aura Salon OS
                  </span>
                  <p className="text-xs text-[var(--aura-purple)] font-semibold mt-1">Modern All-in-One Platform</p>
                </div>
              </div>
              <div className="p-5 md:col-span-4 flex items-center">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Conventional / Generic Software
                  </span>
                  <p className="text-xs text-zinc-400 font-medium mt-1">Legacy tools &amp; manual spreadsheets</p>
                </div>
              </div>
            </div>

            {/* Comparison Categories */}
            {COMPARISON_POINTS.map((cat, catIdx) => (
              <div key={cat.category} className={catIdx > 0 ? "border-t-2 border-[var(--aura-border)]" : ""}>
                <div className="bg-[#F6F3FB] px-6 py-3 border-b border-[var(--aura-border)]">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[var(--aura-purple)]">
                    {cat.category}
                  </h4>
                </div>

                {cat.features.map((item, itemIdx) => (
                  <div
                    key={item.name}
                    className={`grid grid-cols-1 md:grid-cols-12 transition-colors hover:bg-slate-50/50 ${
                      itemIdx < cat.features.length - 1 ? "border-b border-[var(--aura-border)]" : ""
                    }`}
                  >
                    {/* Left Feature Info */}
                    <div className="p-5 md:col-span-4 flex flex-col justify-center">
                      <h5 className="text-sm font-bold text-[var(--aura-heading)]">{item.name}</h5>
                      <span className="mt-1.5 inline-block text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md self-start border border-emerald-200/50">
                        ✨ {item.auraBenefit}
                      </span>
                    </div>

                    {/* Middle: Aura Feature */}
                    <div className="p-5 md:col-span-4 bg-[var(--aura-purple)]/[0.03] border-t md:border-t-0 md:border-l md:border-r border-[var(--aura-border)] flex items-start gap-3">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 mt-0.5">
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </div>
                      <p className="text-xs text-[var(--aura-heading)] font-medium leading-relaxed">
                        {item.auraDesc}
                      </p>
                    </div>

                    {/* Right: Others */}
                    <div className="p-5 md:col-span-4 bg-zinc-50/50 border-t md:border-t-0 border-[var(--aura-border)] flex items-start gap-3">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600 mt-0.5">
                        <X className="h-3.5 w-3.5 stroke-[3]" />
                      </div>
                      <p className="text-xs text-zinc-600 leading-relaxed">
                        {item.othersDesc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Bottom Conversion Card */}
          <div className="mt-16 overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#1E1435_0%,#341B68_50%,#1B0F33_100%)] p-8 sm:p-12 text-center text-white shadow-2xl relative">
            <div className="relative z-10 max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-purple-200 backdrop-blur-md mb-4 border border-white/10">
                Easy 15-Minute Onboarding
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Ready to Upgrade Your Salon Experience?
              </h3>
              <p className="mt-3 text-sm sm:text-base text-purple-200/80 leading-relaxed">
                Join high-performing salons, spas, and aesthetic clinics across India running smoother, error-free front desks with Aura.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <LiquidButton asChild size="lg" className="rounded-full bg-white text-[#2D176F] font-bold hover:bg-purple-50 shadow-md">
                  <Link href={CTA_LINKS.demo}>
                    Request Free Demo Walkthrough
                    <ArrowRight className="h-4 w-4 ml-1.5" />
                  </Link>
                </LiquidButton>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Talk to a Salon Specialist
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

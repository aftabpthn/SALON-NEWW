"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { 
  Sparkles, 
  Calendar, 
  TrendingUp, 
  Users, 
  Receipt, 
  ShieldCheck, 
  ArrowRight, 
  Star, 
  MessageSquare, 
  Scissors, 
  ChevronRight,
  Flame,
  CheckCircle2,
  Clock,
  HelpCircle,
  Smartphone
} from "lucide-react";
import { CTA_LINKS } from "@/lib/constants";
import { POSSandbox } from "@/components/landing/POSSandbox";
import { ROICalculator } from "@/components/landing/ROICalculator";

// 1. Photo-rich Visual Industries Cards
const VISUAL_INDUSTRIES = [
  {
    title: "Hair Salon",
    desc: "Chair scheduling, color recipes & stylist commissions",
    bgImg: "/images/industries/1.webp",
    tag: "Most Popular",
    href: "/platform",
  },
  {
    title: "Spa & Wellness",
    desc: "Therapy rooms, packages & Ayurvedic billing",
    bgImg: "/images/industries/2.webp",
    tag: "Packages",
    href: "/workflows",
  },
  {
    title: "Nail Studio",
    desc: "Nail art catalog, technician queue & inventory",
    bgImg: "/images/industries/7.webp",
    tag: "Turns & Queue",
    href: "/features/billing",
  },
  {
    title: "Barbershop",
    desc: "Speed walk-in queue, haircut tokens & UPI checkout",
    bgImg: "/images/industries/5.webp",
    tag: "Speed POS",
    href: "/pos",
  },
  {
    title: "Aesthetic Clinic",
    desc: "Doctor appointments, client history & treatment sessions",
    bgImg: "/images/industries/8.webp",
    tag: "Clinical CRM",
    href: "/customer-app",
  },
  {
    title: "Tattoo Studio",
    desc: "Artist deposit tracking & hourly project billing",
    bgImg: "/images/industries/3.webp",
    tag: "Artist Roster",
    href: "/features",
  },
];

// 2. Visual Value Pillar Showcase (Real Photos + Feature Overlay)
const VISUAL_PILLARS = [
  {
    title: "Drive Repeat Clients",
    subtitle: "Loyalty, Memberships & Packages",
    metric: "+42% Repeat Visits",
    img: "/images/value-pillars/customer-engagement.jpg",
    desc: "Keep clients hooked with digital wallet credits and automatic birthday vouchers.",
    href: "/features/client-crm",
  },
  {
    title: "Real-time Profit & Data",
    subtitle: "Stop Product Pilferage",
    metric: "Save ₹15,000/mo",
    img: "/images/value-pillars/business-data.jpg",
    desc: "Track recipe-level consumption of hair color & serums with instant low stock alerts.",
    href: "/inventory",
  },
  {
    title: "Fast 3-Click Checkout",
    subtitle: "100% GST Compliant Billing",
    metric: "3 Sec Invoicing",
    img: "/images/value-pillars/revenue-growth.jpg",
    desc: "Lightning fast billing with instant UPI QR, split pay and WhatsApp PDF bills.",
    href: "/pos",
  },
];

// 3. Mini Swipeable Module Badges
const CORE_MODULES = [
  {
    icon: Calendar,
    title: "24/7 Booking",
    desc: "WhatsApp, Instagram & Web self-booking.",
    badge: "Auto-fill",
    badgeColor: "bg-purple-100 text-purple-700",
    href: "/booking",
  },
  {
    icon: Receipt,
    title: "3-Click POS",
    desc: "Lightning UPI billing & split payments.",
    badge: "GST Ready",
    badgeColor: "bg-emerald-100 text-emerald-700",
    href: "/pos",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp AI",
    desc: "No-show alerts & birthday reminders.",
    badge: "Zero Spam",
    badgeColor: "bg-green-100 text-green-700",
    href: "/whatsapp-marketing",
  },
  {
    icon: Users,
    title: "Staff Payroll",
    desc: "Commission calculator & attendance.",
    badge: "Transparent",
    badgeColor: "bg-blue-100 text-blue-700",
    href: "/staff-management",
  },
  {
    icon: TrendingUp,
    title: "Stock Control",
    desc: "Recipe consumption & barcode scan.",
    badge: "Anti-waste",
    badgeColor: "bg-amber-100 text-amber-700",
    href: "/inventory",
  },
];

const MINI_REVIEWS = [
  {
    name: "Lemon Salon",
    city: "Mumbai",
    rating: 5,
    tag: "3 Outlets",
    comment: "Reduced front desk chaos completely. WhatsApp booking is instant and clients love it!",
  },
  {
    name: "Purple Spa",
    city: "Delhi NCR",
    rating: 5,
    tag: "Day Spa",
    comment: "Revenue jumped 35% in 60 days using automated birthday vouchers and loyalty points.",
  },
  {
    name: "Looks Salon",
    city: "Bengaluru",
    rating: 5,
    tag: "Franchise",
    comment: "Inventory wastage dropped to near zero with recipe consumption tracking on hair color.",
  },
  {
    name: "Geetanjali Salon",
    city: "Hyderabad",
    rating: 5,
    tag: "Luxury",
    comment: "Stylists can check their daily tips and commissions in real time on their phones.",
  },
];

const QUICK_FAQS = [
  {
    q: "How fast is onboarding and data setup?",
    a: "Takes under 15 minutes. Our onboarding specialists import all your client contacts, service menu, and inventory list completely free of charge.",
  },
  {
    q: "Does Aura work on mobile phones and tablets?",
    a: "Yes! Aura works smoothly on any iPhone, Android phone, iPad, tablet, or PC browser with real-time cloud sync.",
  },
  {
    q: "Can I manage multiple salon branches?",
    a: "Yes, you can track live counter sales, staff occupancy, and transfer inventory between outlets with a single owner login.",
  },
  {
    q: "Is GST billing supported?",
    a: "100% GST compliant invoicing with SAC codes, split CGST/SGST/IGST, and one-click monthly export for your CA.",
  },
];

const TRUST_BRANDS = [
  "LOOKS SALON",
  "TONI&GUY",
  "GEETANJALI",
  "HABIB'S",
  "NAILASHES",
  "ENRICH BEAUTY"
];

export function MobileCompactExperience() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <div className="block md:hidden bg-[#FBF9F5] pb-16 text-[#1D1B20]">
      {/* 1. COMPACT TRUST BAR & METRICS */}
      <div className="bg-[linear-gradient(135deg,#1E1133,#381E61)] px-4 py-3.5 text-white">
        <div className="flex items-center justify-between text-center divide-x divide-white/10 mb-2.5">
          <div className="flex-1 px-1">
            <p className="text-base font-extrabold text-amber-300">3,500+</p>
            <p className="text-[10px] text-purple-200/80">Active Salons</p>
          </div>
          <div className="flex-1 px-1">
            <p className="text-base font-extrabold text-emerald-300">4.9 ★</p>
            <p className="text-[10px] text-purple-200/80">Google Rating</p>
          </div>
          <div className="flex-1 px-1">
            <p className="text-base font-extrabold text-white">15 Min</p>
            <p className="text-[10px] text-purple-200/80">Free Setup</p>
          </div>
        </div>

        {/* Ticker of trusted brands */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none opacity-85 text-[11px] font-semibold tracking-wider text-purple-200">
          <span className="text-amber-300 shrink-0 font-bold text-[10px] uppercase">Trusted:</span>
          {TRUST_BRANDS.map((b, i) => (
            <span key={i} className="shrink-0 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10">
              {b}
            </span>
          ))}
        </div>
      </div>

      {/* 2. VISUAL SALON TYPES — SWIPEABLE PHOTO CARDS */}
      <div className="mt-5 px-3">
        <div className="flex items-center justify-between px-1 mb-2.5">
          <div>
            <h2 className="text-sm font-bold text-gray-900">Built For Every Salon Type</h2>
            <p className="text-[11px] text-gray-600">Select your salon setup</p>
          </div>
          <span className="text-[10px] text-purple-700 font-bold bg-purple-50 px-2 py-0.5 rounded-full">
            Swipe 👉
          </span>
        </div>

        {/* Photo Card Carousel */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory">
          {VISUAL_INDUSTRIES.map((ind, idx) => (
            <Link
              key={idx}
              href={ind.href}
              className="shrink-0 snap-center relative w-[68vw] max-w-[260px] aspect-[4/3] rounded-2xl overflow-hidden shadow-md group border border-purple-900/10 active:scale-95 transition-transform"
            >
              <Image
                src={ind.bgImg}
                alt={ind.title}
                fill
                sizes="(max-width: 640px) 70vw, 260px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15" />
              
              <div className="absolute inset-0 p-3.5 flex flex-col justify-between text-white z-10">
                <span className="self-start rounded-full bg-white/25 backdrop-blur-md px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-purple-100 border border-white/20">
                  {ind.tag}
                </span>

                <div>
                  <h3 className="text-sm font-extrabold text-white flex items-center justify-between">
                    {ind.title}
                    <ArrowRight className="h-3.5 w-3.5 text-amber-300" />
                  </h3>
                  <p className="text-[10px] text-white/80 line-clamp-2 mt-0.5 leading-snug">
                    {ind.desc}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* 3. VISUAL VALUE PILLARS (Photo Stories with overlay) */}
      <div className="mt-6 px-3">
        <div className="flex items-center justify-between px-1 mb-2.5">
          <div>
            <h2 className="text-sm font-bold text-gray-900">Why Top Salons Choose Aura</h2>
            <p className="text-[11px] text-gray-600">Grow sales & automate operations</p>
          </div>
          <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
            Proven Results
          </span>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-none snap-x snap-mandatory">
          {VISUAL_PILLARS.map((pillar, i) => (
            <div
              key={i}
              className="shrink-0 snap-center w-[78vw] max-w-[290px] rounded-2xl overflow-hidden border border-purple-100 bg-white shadow-sm flex flex-col"
            >
              <div className="relative h-32 w-full">
                <Image
                  src={pillar.img}
                  alt={pillar.title}
                  fill
                  sizes="(max-width: 640px) 80vw, 290px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute bottom-2 left-2.5 rounded-full bg-emerald-500/90 backdrop-blur-md px-2 py-0.5 text-[10px] font-extrabold text-white shadow-sm">
                  {pillar.metric}
                </span>
              </div>

              <div className="p-3.5 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--aura-purple)]">
                    {pillar.subtitle}
                  </p>
                  <h3 className="text-xs font-bold text-gray-900 mt-0.5">{pillar.title}</h3>
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
                <Link
                  href={pillar.href}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[var(--aura-purple)]"
                >
                  Learn more <ChevronRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. CORE TOOLS QUICK SWIPE CHIPS */}
      <div className="mt-5 px-3">
        <div className="flex items-center justify-between px-1 mb-2">
          <span className="text-xs font-bold text-gray-900">All Modules in 1 Click</span>
          <span className="text-[10px] text-gray-500">Swipe cards 👉</span>
        </div>
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory">
          {CORE_MODULES.map((mod, i) => {
            const Icon = mod.icon;
            return (
              <Link
                key={i}
                href={mod.href}
                className="shrink-0 snap-start w-36 rounded-xl border border-gray-200 bg-white p-3 shadow-xs active:scale-95 transition-transform"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="h-7 w-7 rounded-lg bg-purple-50 flex items-center justify-center text-[var(--aura-purple)]">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-md ${mod.badgeColor}`}>
                    {mod.badge}
                  </span>
                </div>
                <p className="text-xs font-bold text-gray-900 truncate">{mod.title}</p>
                <p className="text-[10px] text-gray-500 line-clamp-2 mt-0.5 leading-snug">{mod.desc}</p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 5. INTERACTIVE LIVE POS SANDBOX (Visual Touch-friendly) */}
      <div className="mt-6 px-1">
        <div className="px-3 mb-2 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-gray-900">Live POS Checkout Demo</h2>
            <p className="text-[11px] text-gray-600">Add services and generate instant GST bill</p>
          </div>
          <span className="rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5">
            Try Now
          </span>
        </div>
        <POSSandbox />
      </div>

      {/* 6. ROI & REVENUE CALCULATOR */}
      <div className="mt-6 px-1">
        <ROICalculator />
      </div>

      {/* 7. REVIEWS & TESTIMONIALS */}
      <div className="mt-6 px-3">
        <div className="flex items-center justify-between px-1 mb-2">
          <div>
            <h2 className="text-sm font-bold text-gray-900">Owner Reviews</h2>
            <p className="text-[11px] text-gray-600">Rated 4.9/5 by 3,500+ salons</p>
          </div>
          <div className="flex text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
            ))}
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-3 pt-1 scrollbar-none snap-x snap-mandatory">
          {MINI_REVIEWS.map((rev, i) => (
            <div
              key={i}
              className="shrink-0 snap-center w-[78vw] max-w-[290px] rounded-2xl border border-gray-200 bg-white p-4 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="text-xs font-bold text-gray-900">{rev.name}</h3>
                    <p className="text-[10px] text-gray-500">{rev.city} · {rev.tag}</p>
                  </div>
                  <div className="flex text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-700 italic leading-relaxed line-clamp-3">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-gray-100 flex items-center gap-1 text-[10px] text-emerald-600 font-medium">
                <ShieldCheck className="h-3 w-3 text-emerald-500" /> Verified Salon Partner
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 8. QUICK ACCORDION FAQ */}
      <div className="mt-5 px-3">
        <div className="flex items-center gap-1.5 px-1 mb-2 text-gray-900">
          <HelpCircle className="h-4 w-4 text-[var(--aura-purple)]" />
          <h2 className="text-sm font-bold">Frequently Asked Questions</h2>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden divide-y divide-gray-100 shadow-sm">
          {QUICK_FAQS.map((item, idx) => (
            <div key={idx} className="p-3">
              <button
                type="button"
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full text-left flex items-center justify-between gap-2 text-xs font-bold text-gray-800"
              >
                <span>{item.q}</span>
                <ChevronRight
                  className={`h-3.5 w-3.5 text-gray-400 transition-transform ${activeFaq === idx ? "rotate-90 text-[var(--aura-purple)]" : ""}`}
                />
              </button>
              {activeFaq === idx && (
                <p className="mt-2 text-xs text-gray-600 leading-relaxed pl-1 pr-2">
                  {item.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 9. BOTTOM CONVERSION BANNER */}
      <div className="mt-6 mx-3 rounded-2xl bg-gradient-to-r from-purple-700 to-indigo-700 p-4 text-center text-white shadow-lg">
        <h3 className="text-base font-extrabold">Ready to Upgrade Your Salon?</h3>
        <p className="text-xs text-purple-100 mt-1">Get 14 days full free trial. 100% free migration.</p>
        <Link
          href={CTA_LINKS.demo}
          className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-white py-2.5 text-xs font-bold text-purple-950 shadow-md active:scale-95 transition-transform"
        >
          Book 15-Min Free Demo <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* 10. STICKY BOTTOM ACTION BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-purple-100 px-3 py-2 flex items-center justify-between gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <div className="flex-1">
          <p className="text-[11px] font-bold text-gray-900 leading-tight">Aura Salon OS</p>
          <p className="text-[9px] text-gray-500">14-day free trial · No card</p>
        </div>
        <div className="flex items-center gap-1.5">
          <Link
            href="/pos"
            className="rounded-lg border border-purple-200 px-3 py-1.5 text-xs font-bold text-[var(--aura-purple)] active:scale-95"
          >
            Explore
          </Link>
          <Link
            href={CTA_LINKS.demo}
            className="rounded-lg bg-[var(--aura-purple)] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm active:scale-95"
          >
            Get Demo
          </Link>
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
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
  Store, 
  ChevronRight,
  Sparkle
} from "lucide-react";
import { CTA_LINKS } from "@/lib/constants";

const CORE_MODULES = [
  {
    icon: Calendar,
    title: "Appointment Booking",
    desc: "24/7 self-booking via WhatsApp, Instagram & Website.",
    badge: "Auto-fill",
    badgeColor: "bg-purple-100 text-purple-700",
    metric: "98% Confirm Rate",
    href: "/booking",
  },
  {
    icon: Receipt,
    title: "3-Click POS & GST",
    desc: "Lightning fast billing with instant UPI & Split Pay.",
    badge: "GST Invoicing",
    badgeColor: "bg-emerald-100 text-emerald-700",
    metric: "3 Sec Checkout",
    href: "/pos",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Marketing",
    desc: "Automated reminders, birthday vouchers & review requests.",
    badge: "Zero Spam",
    badgeColor: "bg-green-100 text-green-700",
    metric: "42% More Visits",
    href: "/whatsapp-marketing",
  },
  {
    icon: Users,
    title: "Staff & Commission",
    desc: "Automated tip splitting, attendance roster & commission slips.",
    badge: "Transparent",
    badgeColor: "bg-blue-100 text-blue-700",
    metric: "100% Error-free",
    href: "/staff-management",
  },
  {
    icon: TrendingUp,
    title: "Inventory & Barcode",
    desc: "Recipe consumption tracking & low-stock WhatsApp alerts.",
    badge: "Anti-pilferage",
    badgeColor: "bg-amber-100 text-amber-700",
    metric: "Save ₹15k/mo",
    href: "/inventory",
  },
];

const SALON_TYPES = [
  { name: "Hair Salon", icon: Scissors, href: "/platform" },
  { name: "Spa & Wellness", icon: Sparkles, href: "/workflows" },
  { name: "Nail Studio", icon: Sparkle, href: "/features" },
  { name: "Barbershop", icon: Users, href: "/pos" },
  { name: "Aesthetic Clinic", icon: ShieldCheck, href: "/customer-app" },
];

const MINI_REVIEWS = [
  {
    name: "Lemon Salon",
    city: "Mumbai",
    rating: 5,
    tag: "3 Outlets",
    comment: "Reduced front desk chaos completely. WhatsApp booking is instant!",
  },
  {
    name: "Purple Spa",
    city: "Delhi NCR",
    rating: 5,
    tag: "Day Spa",
    comment: "Revenue jumped 35% in 60 days using automated birthday reminders.",
  },
  {
    name: "Looks Salon",
    city: "Bengaluru",
    rating: 5,
    tag: "Franchise",
    comment: "Inventory wastage dropped to near zero with recipe consumption tracking.",
  },
];

const QUICK_FAQS = [
  {
    q: "How fast is setup?",
    a: "Takes less than 15 minutes. Our team migrates all your client contacts, service menu, and inventory for free.",
  },
  {
    q: "Does it work on mobile phones?",
    a: "Yes! Aura works smoothly on any mobile browser, tablet (iPad/Android), or laptop without installing heavy apps.",
  },
  {
    q: "Can I manage multiple salon branches?",
    a: "Yes, you can monitor live sales, staff occupancy, and stock transfers across all branches with a single owner login.",
  },
];

export function MobileCompactExperience() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <div className="block md:hidden bg-[#FBF9F5] pb-14 text-[#1D1B20]">
      {/* 1. TOP METRIC STRIP (Tiny quick stats) */}
      <div className="bg-[linear-gradient(135deg,#201335,#381E61)] px-4 py-3 text-white">
        <div className="flex items-center justify-between text-center divide-x divide-white/10">
          <div className="flex-1 px-1">
            <p className="text-base font-extrabold text-amber-300">3,500+</p>
            <p className="text-[10px] text-purple-200/80">Salons in India</p>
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
      </div>

      {/* 2. SWIPEABLE SALON TYPES (Horizontal chips) */}
      <div className="mt-4 px-3">
        <div className="flex items-center justify-between px-1 mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--aura-purple)]">
            Built For Your Business
          </span>
          <span className="text-[10px] text-gray-500 font-medium">Swipe 👉</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory">
          {SALON_TYPES.map((type, idx) => {
            const Icon = type.icon;
            return (
              <Link
                key={idx}
                href={type.href}
                className="shrink-0 snap-start flex items-center gap-1.5 rounded-full border border-purple-200/70 bg-white px-3.5 py-1.5 shadow-sm active:scale-95 transition-transform"
              >
                <Icon className="h-3.5 w-3.5 text-[var(--aura-purple)]" />
                <span className="text-xs font-semibold text-gray-800 whitespace-nowrap">{type.name}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 3. KEY FEATURES — TINY SWIPEABLE CARDS */}
      <div className="mt-6 px-3">
        <div className="flex items-center justify-between px-1 mb-2">
          <div>
            <h2 className="text-sm font-bold text-gray-900">Everything Your Salon Needs</h2>
            <p className="text-[11px] text-gray-600">Swipe cards to explore tools</p>
          </div>
          <span className="rounded-full bg-purple-100 px-2 py-0.5 text-[10px] font-bold text-purple-700">
            5 Modules
          </span>
        </div>

        {/* Horizontal Swipeable Cards Container */}
        <div className="flex gap-3 overflow-x-auto pb-3 pt-1 scrollbar-none snap-x snap-mandatory">
          {CORE_MODULES.map((mod, i) => {
            const Icon = mod.icon;
            return (
              <div
                key={i}
                className="shrink-0 snap-center w-[78vw] max-w-[290px] rounded-2xl border border-purple-100 bg-white p-4 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="h-9 w-9 rounded-xl bg-purple-50 flex items-center justify-center text-[var(--aura-purple)] border border-purple-100">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${mod.badgeColor}`}>
                      {mod.badge}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 leading-snug">{mod.title}</h3>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed line-clamp-2">{mod.desc}</p>
                </div>

                <div className="mt-3.5 pt-2.5 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                    {mod.metric}
                  </span>
                  <Link
                    href={mod.href}
                    className="inline-flex items-center gap-0.5 text-xs font-bold text-[var(--aura-purple)] active:translate-x-0.5 transition-transform"
                  >
                    View <ChevronRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. INSTANT DEMO / WHATSAPP TEASER (Single compact card) */}
      <div className="mt-5 mx-3 rounded-2xl bg-gradient-to-r from-purple-900 to-indigo-900 p-4 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold text-amber-300 mb-1.5">
            ⚡ Quick POS + WhatsApp
          </div>
          <h3 className="text-sm font-bold leading-tight">Billing & WhatsApp Reminders in 1 App</h3>
          <p className="text-xs text-purple-200 mt-1 leading-relaxed">
            Send bills directly on WhatsApp with your salon logo. Never lose a client again.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <Link
              href={CTA_LINKS.demo}
              className="flex-1 rounded-xl bg-white text-center py-2 text-xs font-bold text-purple-950 shadow-sm active:scale-95 transition-transform"
            >
              Book Live Demo
            </Link>
            <Link
              href="/pos"
              className="flex-1 rounded-xl bg-white/10 border border-white/20 text-center py-2 text-xs font-semibold text-white active:scale-95 transition-transform"
            >
              See Sample Bill
            </Link>
          </div>
        </div>
      </div>

      {/* 5. REVIEWS — SWIPEABLE TESTIMONIALS */}
      <div className="mt-6 px-3">
        <div className="flex items-center justify-between px-1 mb-2">
          <div>
            <h2 className="text-sm font-bold text-gray-900">Salon Owners Love Aura</h2>
            <p className="text-[11px] text-gray-600">Rated 4.9/5 by 3,500+ owners</p>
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
              className="shrink-0 snap-center w-[75vw] max-w-[280px] rounded-2xl border border-gray-200 bg-white p-3.5 shadow-sm flex flex-col justify-between"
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
              <div className="mt-2.5 pt-2 border-t border-gray-100 flex items-center gap-1 text-[10px] text-emerald-600 font-medium">
                <ShieldCheck className="h-3 w-3 text-emerald-500" /> Verified Salon Owner
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. COMPACT FAQ ACCORDION */}
      <div className="mt-5 px-3">
        <h2 className="text-sm font-bold text-gray-900 px-1 mb-2">Frequently Asked Questions</h2>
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

      {/* 7. QUICK ACTION / CTA BOTTOM BANNER */}
      <div className="mt-6 mx-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 p-4 text-center text-white shadow-lg">
        <h3 className="text-base font-extrabold">Ready to Scale Your Salon?</h3>
        <p className="text-xs text-purple-100 mt-1">Get 14 days free trial. No credit card required.</p>
        <Link
          href={CTA_LINKS.demo}
          className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-white py-2.5 text-xs font-bold text-purple-950 shadow-md active:scale-95 transition-transform"
        >
          Book 15-Min Free Demo <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* 8. STICKY MOBILE BOTTOM BAR (Compact action bar for instant conversion) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-purple-100 px-3 py-2 flex items-center justify-between gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <div className="flex-1">
          <p className="text-[11px] font-bold text-gray-900 leading-tight">Start with Aura</p>
          <p className="text-[9px] text-gray-500">100% Free Data Migration</p>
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

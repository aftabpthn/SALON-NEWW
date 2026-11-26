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
  HelpCircle,
  Calculator,
  Plus,
  Trash2
} from "lucide-react";
import { CTA_LINKS } from "@/lib/constants";

// 1. Photo-rich Visual Industries Cards (Compact tiny ratio)
const VISUAL_INDUSTRIES = [
  {
    title: "Hair Salon",
    desc: "Chairs, recipes & commissions",
    bgImg: "/images/industries/1.webp",
    tag: "Popular",
    href: "/platform",
  },
  {
    title: "Spa & Wellness",
    desc: "Rooms & packages",
    bgImg: "/images/industries/2.webp",
    tag: "Packages",
    href: "/workflows",
  },
  {
    title: "Nail Studio",
    desc: "Art catalog & turns",
    bgImg: "/images/industries/7.webp",
    tag: "Turns",
    href: "/features/billing",
  },
  {
    title: "Barbershop",
    desc: "Speed queue & UPI POS",
    bgImg: "/images/industries/5.webp",
    tag: "Fast POS",
    href: "/features/billing",
  },
  {
    title: "Skin Clinic",
    desc: "Doctor CRM & sessions",
    bgImg: "/images/industries/8.webp",
    tag: "Clinical",
    href: "/customer-app",
  },
  {
    title: "Tattoo Studio",
    desc: "Deposits & rosters",
    bgImg: "/images/industries/3.webp",
    tag: "Rosters",
    href: "/features",
  },
];

// 2. Visual Value Pillar Showcase (Photo Cards)
const VISUAL_PILLARS = [
  {
    title: "Drive Repeat Clients",
    subtitle: "Loyalty & WhatsApp",
    metric: "+42% Repeat",
    img: "/images/value-pillars/customer-engagement.webp",
    desc: "Digital wallet points & birthday vouchers.",
    href: "/features/client-crm",
  },
  {
    title: "Real-time Profit & Data",
    subtitle: "Zero Pilferage",
    metric: "Save ₹15k/mo",
    img: "/images/value-pillars/business-data.webp",
    desc: "Recipe-level consumption tracking on colors.",
    href: "/features/inventory",
  },
  {
    title: "3-Click Billing",
    subtitle: "100% GST Ready",
    metric: "3s Checkout",
    img: "/images/value-pillars/revenue-growth.webp",
    desc: "Instant UPI QR & WhatsApp PDF bills.",
    href: "/features/billing",
  },
];

// 3. Mini Swipeable Module Badges
const CORE_MODULES = [
  {
    icon: Calendar,
    title: "24/7 Booking",
    desc: "WhatsApp & Web self-booking",
    badge: "Auto-sync",
    badgeColor: "bg-purple-100 text-purple-700",
    href: "/features/appointments",
  },
  {
    icon: Receipt,
    title: "3-Click POS",
    desc: "Fast UPI & GST billing",
    badge: "GST Ready",
    badgeColor: "bg-emerald-100 text-emerald-700",
    href: "/features/billing",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp AI",
    desc: "Reminders & birthday vouchers",
    badge: "Automated",
    badgeColor: "bg-green-100 text-green-700",
    href: "/features/marketing-ai",
  },
  {
    icon: Users,
    title: "Staff Payroll",
    desc: "Live tips & commissions",
    badge: "Transparent",
    badgeColor: "bg-blue-100 text-blue-700",
    href: "/features/staff-management",
  },
  {
    icon: TrendingUp,
    title: "Inventory",
    desc: "Barcode & recipe consumption",
    badge: "Anti-waste",
    badgeColor: "bg-amber-100 text-amber-700",
    href: "/features/inventory",
  },
];

const MINI_SERVICES = [
  { id: "1", name: "Haircut & Blowdry", price: 1200 },
  { id: "2", name: "Keratin Spa Treatment", price: 2800 },
  { id: "3", name: "Radiance Facial", price: 2200 },
  { id: "4", name: "Beard Trim & Towel", price: 600 },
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
    a: "Takes under 15 minutes. Our onboarding specialists import all your client contacts, service menu, and inventory completely free.",
  },
  {
    q: "Does Aura work on mobile phones?",
    a: "Yes! Aura works smoothly on any iPhone, Android phone, iPad, or PC browser with real-time cloud sync.",
  },
  {
    q: "Can I manage multiple salon branches?",
    a: "Yes, you can track live counter sales, occupancy, and transfer stock between outlets from one login.",
  },
  {
    q: "Is GST billing supported?",
    a: "100% GST compliant invoicing with SAC codes, split taxes, and one-click monthly CA exports.",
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

  // Tiny Interactive POS State
  const [selectedServices, setSelectedServices] = useState<string[]>(["1"]);
  const [paymentDone, setPaymentDone] = useState(false);

  // Tiny ROI Slider State
  const [monthlyVisits, setMonthlyVisits] = useState(300);
  const [avgTicket, setAvgTicket] = useState(1500);

  const toggleService = (id: string) => {
    setPaymentDone(false);
    setSelectedServices((prev) => 
      prev.includes(id) ? (prev.length > 1 ? prev.filter((s) => s !== id) : prev) : [...prev, id]
    );
  };

  const posTotal = selectedServices.reduce((sum, id) => {
    const item = MINI_SERVICES.find((s) => s.id === id);
    return sum + (item ? item.price : 0);
  }, 0);
  const posGst = Math.round(posTotal * 0.18);
  const posFinal = posTotal + posGst;

  // Monthly upside estimation
  const recoveredUpside = Math.round(monthlyVisits * avgTicket * 0.10 * 0.20 + 16 * 300);

  return (
    <div className="block md:hidden bg-[#FBF9F5] pb-16 text-[#1D1B20]">
      {/* 1. COMPACT TRUST BAR & METRICS */}
      <div className="bg-[linear-gradient(135deg,#1E1133,#381E61)] px-4 py-3 text-white">
        <div className="flex items-center justify-between text-center divide-x divide-white/10 mb-2">
          <div className="flex-1 px-1">
            <p className="text-sm font-extrabold text-amber-300">3,500+</p>
            <p className="text-[9px] text-purple-200/80">Active Salons</p>
          </div>
          <div className="flex-1 px-1">
            <p className="text-sm font-extrabold text-emerald-300">4.9 ★</p>
            <p className="text-[9px] text-purple-200/80">Google Rating</p>
          </div>
          <div className="flex-1 px-1">
            <p className="text-sm font-extrabold text-white">15 Min</p>
            <p className="text-[9px] text-purple-200/80">Free Setup</p>
          </div>
        </div>

        {/* Ticker of trusted brands */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none opacity-85 text-[10px] font-semibold text-purple-200">
          <span className="text-amber-300 shrink-0 font-bold text-[9px] uppercase">Trusted:</span>
          {TRUST_BRANDS.map((b, i) => (
            <span key={i} className="shrink-0 bg-white/10 px-2 py-0.5 rounded-full border border-white/10 text-[9px]">
              {b}
            </span>
          ))}
        </div>
      </div>

      {/* 2. VISUAL SALON TYPES — TINY SWIPEABLE PHOTO CARDS */}
      <div className="mt-4 px-3">
        <div className="flex items-center justify-between px-1 mb-2">
          <div>
            <h2 className="text-xs font-bold text-gray-900">Built For Every Salon</h2>
            <p className="text-[10px] text-gray-500">Select your salon setup</p>
          </div>
          <span className="text-[9px] text-purple-700 font-bold bg-purple-50 px-2 py-0.5 rounded-full">
            Swipe 👉
          </span>
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none snap-x snap-mandatory">
          {VISUAL_INDUSTRIES.map((ind, idx) => (
            <Link
              key={idx}
              href={ind.href}
              className="shrink-0 snap-center relative w-44 aspect-[16/10] rounded-xl overflow-hidden shadow-xs group border border-purple-900/10 active:scale-95 transition-transform"
            >
              <Image
                src={ind.bgImg}
                alt={ind.title}
                fill
                sizes="176px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
              
              <div className="absolute inset-0 p-2.5 flex flex-col justify-between text-white z-10">
                <span className="self-start rounded-full bg-white/25 backdrop-blur-md px-1.5 py-0.5 text-[8px] font-extrabold uppercase text-purple-100">
                  {ind.tag}
                </span>

                <div>
                  <h3 className="text-xs font-bold text-white flex items-center justify-between">
                    {ind.title}
                    <ArrowRight className="h-3 w-3 text-amber-300" />
                  </h3>
                  <p className="text-[9px] text-white/80 line-clamp-1 mt-0.5">
                    {ind.desc}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* 3. VISUAL VALUE STORIES (Compact Photo Cards) */}
      <div className="mt-4 px-3">
        <div className="flex items-center justify-between px-1 mb-2">
          <div>
            <h2 className="text-xs font-bold text-gray-900">Proven Results</h2>
            <p className="text-[10px] text-gray-500">More repeat clients, zero stock loss</p>
          </div>
          <span className="text-[9px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
            Verified
          </span>
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none snap-x snap-mandatory">
          {VISUAL_PILLARS.map((pillar, i) => (
            <div
              key={i}
              className="shrink-0 snap-center w-56 rounded-xl overflow-hidden border border-purple-100 bg-white shadow-xs flex flex-col"
            >
              <div className="relative h-20 w-full">
                <Image
                  src={pillar.img}
                  alt={pillar.title}
                  fill
                  sizes="224px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                <span className="absolute bottom-1.5 left-2 rounded-full bg-emerald-500/95 px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                  {pillar.metric}
                </span>
              </div>

              <div className="p-2.5 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-[11px] font-bold text-gray-900 leading-snug">{pillar.title}</h3>
                  <p className="text-[9px] text-gray-500 mt-0.5 line-clamp-1">{pillar.desc}</p>
                </div>
                <Link
                  href={pillar.href}
                  className="mt-1.5 inline-flex items-center gap-0.5 text-[10px] font-bold text-[var(--aura-purple)]"
                >
                  Explore <ChevronRight className="h-2.5 w-2.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. CORE TOOLS QUICK SWIPE CHIPS */}
      <div className="mt-4 px-3">
        <div className="flex items-center justify-between px-1 mb-1.5">
          <span className="text-xs font-bold text-gray-900">All Modules</span>
          <span className="text-[9px] text-gray-500">Swipe 👉</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none snap-x snap-mandatory">
          {CORE_MODULES.map((mod, i) => {
            const Icon = mod.icon;
            return (
              <Link
                key={i}
                href={mod.href}
                className="shrink-0 snap-start w-32 rounded-xl border border-gray-200 bg-white p-2.5 shadow-xs active:scale-95 transition-transform"
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="h-6 w-6 rounded-md bg-purple-50 flex items-center justify-center text-[var(--aura-purple)]">
                    <Icon className="h-3 w-3" />
                  </div>
                  <span className={`text-[8px] font-bold px-1 py-0.2 rounded ${mod.badgeColor}`}>
                    {mod.badge}
                  </span>
                </div>
                <p className="text-[11px] font-bold text-gray-900 truncate">{mod.title}</p>
                <p className="text-[9px] text-gray-500 truncate mt-0.5">{mod.desc}</p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 5. TINY INTERACTIVE POS DEMO (Replaces heavy desktop POS sandbox) */}
      <div className="mt-4 px-3">
        <div className="rounded-2xl border border-purple-200 bg-white p-3.5 shadow-xs">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-2.5">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--aura-purple)]">
                ⚡ Express POS Demo
              </span>
              <p className="text-xs font-bold text-gray-900">Tap services to bill</p>
            </div>
            <span className="rounded-full bg-emerald-50 text-emerald-700 text-[9px] font-bold px-2 py-0.5 border border-emerald-200">
              GST 18% Ready
            </span>
          </div>

          {/* Tiny Service Selector Chips */}
          <div className="grid grid-cols-2 gap-1.5 mb-2.5">
            {MINI_SERVICES.map((srv) => {
              const isSelected = selectedServices.includes(srv.id);
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => toggleService(srv.id)}
                  className={`flex items-center justify-between p-2 rounded-lg text-left text-[10px] font-semibold border transition-all ${
                    isSelected 
                      ? "border-[var(--aura-purple)] bg-purple-50/70 text-[var(--aura-purple)] font-bold" 
                      : "border-gray-200 bg-gray-50/50 text-gray-700"
                  }`}
                >
                  <span className="truncate pr-1">{srv.name}</span>
                  <span className="shrink-0 text-[10px]">₹{srv.price}</span>
                </button>
              );
            })}
          </div>

          {/* Bill Summary Bar */}
          <div className="bg-gray-50 rounded-xl p-2.5 border border-gray-100 flex items-center justify-between text-xs">
            <div>
              <p className="text-[10px] text-gray-500">{selectedServices.length} service(s) + 18% GST</p>
              <p className="text-sm font-extrabold text-gray-900">₹{posFinal.toLocaleString("en-IN")}</p>
            </div>
            <button
              type="button"
              onClick={() => setPaymentDone(true)}
              className="rounded-lg bg-[var(--aura-purple)] px-3 py-1.5 text-xs font-bold text-white shadow-xs active:scale-95 transition-transform"
            >
              {paymentDone ? "✅ Bill Sent!" : "Tap UPI Pay"}
            </button>
          </div>
          {paymentDone && (
            <p className="text-[10px] text-emerald-600 font-semibold mt-1.5 text-center animate-fade-in">
              💬 Digital GST receipt sent to client WhatsApp!
            </p>
          )}
        </div>
      </div>

      {/* 6. TINY ROI CALCULATOR (Compact 2-slider upside) */}
      <div className="mt-4 px-3">
        <div className="rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50/50 to-white p-3.5 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[var(--aura-purple)] uppercase tracking-wider">
              <Calculator className="h-3 w-3" /> Monthly Upside
            </span>
            <span className="text-[11px] font-extrabold text-emerald-600">
              +₹{recoveredUpside.toLocaleString("en-IN")}/mo
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold text-gray-700">
            <div>
              <div className="flex justify-between mb-0.5">
                <span>Visits:</span>
                <span className="font-bold text-gray-900">{monthlyVisits}</span>
              </div>
              <input
                type="range"
                min="50"
                max="1000"
                step="25"
                value={monthlyVisits}
                onChange={(e) => setMonthlyVisits(Number(e.target.value))}
                className="w-full h-1.5 accent-[var(--aura-purple)]"
              />
            </div>
            <div>
              <div className="flex justify-between mb-0.5">
                <span>Avg Ticket:</span>
                <span className="font-bold text-gray-900">₹{avgTicket}</span>
              </div>
              <input
                type="range"
                min="300"
                max="5000"
                step="100"
                value={avgTicket}
                onChange={(e) => setAvgTicket(Number(e.target.value))}
                className="w-full h-1.5 accent-[var(--aura-purple)]"
              />
            </div>
          </div>
          <p className="text-[9px] text-gray-500 mt-2">
            Recover lost revenue from no-shows & save 16+ receptionist hours every month.
          </p>
        </div>
      </div>

      {/* 7. REVIEWS & TESTIMONIALS (Tiny Swipeable) */}
      <div className="mt-4 px-3">
        <div className="flex items-center justify-between px-1 mb-2">
          <div>
            <h2 className="text-xs font-bold text-gray-900">Salon Owner Reviews</h2>
            <p className="text-[10px] text-gray-500">Rated 4.9/5 by 3,500+ salons</p>
          </div>
          <div className="flex text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div className="flex w-max animate-marquee gap-2.5 py-1">
            {[...MINI_REVIEWS, ...MINI_REVIEWS, ...MINI_REVIEWS, ...MINI_REVIEWS].map((rev, i) => (
              <div
                key={i}
                className="w-56 shrink-0 rounded-xl border border-gray-200 bg-white p-3 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <div>
                      <h3 className="text-[11px] font-bold text-gray-900">{rev.name}</h3>
                      <p className="text-[9px] text-gray-400">{rev.city} · {rev.tag}</p>
                    </div>
                    <div className="flex text-amber-400">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-2 w-2 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-600 italic leading-snug line-clamp-2">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
                <div className="mt-2 pt-1.5 border-t border-gray-100 flex items-center gap-1 text-[9px] text-emerald-600 font-medium">
                  <ShieldCheck className="h-2.5 w-2.5 text-emerald-500" /> Verified Partner
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 8. QUICK ACCORDION FAQ */}
      <div className="mt-4 px-3">
        <div className="flex items-center gap-1.5 px-1 mb-1.5 text-gray-900">
          <HelpCircle className="h-3.5 w-3.5 text-[var(--aura-purple)]" />
          <h2 className="text-xs font-bold">Frequently Asked Questions</h2>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden divide-y divide-gray-100 shadow-xs">
          {QUICK_FAQS.map((item, idx) => (
            <div key={idx} className="p-2.5">
              <button
                type="button"
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full text-left flex items-center justify-between gap-2 text-[11px] font-bold text-gray-800"
              >
                <span>{item.q}</span>
                <ChevronRight
                  className={`h-3 w-3 text-gray-400 transition-transform ${activeFaq === idx ? "rotate-90 text-[var(--aura-purple)]" : ""}`}
                />
              </button>
              {activeFaq === idx && (
                <p className="mt-1.5 text-[10px] text-gray-600 leading-relaxed pl-1 pr-1">
                  {item.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 9. BOTTOM CONVERSION BANNER */}
      <div className="mt-5 mx-3 rounded-xl bg-gradient-to-r from-purple-700 to-indigo-700 p-3.5 text-center text-white shadow-md">
        <h3 className="text-sm font-extrabold">Ready to Upgrade Your Salon?</h3>
        <p className="text-[10px] text-purple-100 mt-0.5">7 days full free trial · 100% free migration</p>
        <Link
          href={CTA_LINKS.trial}
          className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-white py-2 text-xs font-bold text-purple-950 shadow-xs active:scale-95 transition-transform"
        >
          Start Free 7-Day Trial <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      {/* 10. STICKY BOTTOM ACTION BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-purple-100 px-3 py-2 flex items-center justify-between gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <div className="flex-1">
          <p className="text-[11px] font-bold text-gray-900 leading-tight">Aura Salon OS</p>
          <p className="text-[9px] text-gray-500">7-day free trial · No card</p>
        </div>
        <div className="flex items-center gap-1.5">
          <Link
            href="/features/billing"
            className="rounded-lg border border-purple-200 px-3 py-1.5 text-xs font-bold text-[var(--aura-purple)] active:scale-95"
          >
            Explore
          </Link>
          <Link
            href={CTA_LINKS.trial}
            className="rounded-lg bg-[var(--aura-purple)] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm active:scale-95"
          >
            Free Trial
          </Link>
        </div>
      </div>
    </div>
  );
}

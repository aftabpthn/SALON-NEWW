"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  X,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  PhoneCall,
  Star,
  Receipt,
  MessageCircle,
  Users,
  Package,
  Building2,
  ChevronDown,
  Clock,
  TrendingUp,
  Award,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GridBackground } from "@/components/ui/GridBackground";
import { CITY_PAGES } from "@/lib/seo-enhancements";

const WHATSAPP_URL = "https://wa.me/917208283341?text=Hi%20Aura%20Team!%20I%20want%20to%20know%20more%20about%20Aura%20Salon%20Software.";

const VALUE_PROPS = [
  {
    icon: Receipt,
    title: "GST-Ready 5-Second POS",
    desc: "Built for rush hours. Auto-calculates 5% & 18% GST with SAC codes, prints thermal receipts, and accepts split UPI + Cash payments.",
    tag: "Speed & Compliance",
  },
  {
    icon: MessageCircle,
    title: "Automated WhatsApp CRM",
    desc: "Cut client no-shows by 78%. Send instant booking alerts, 2-hour reminders, digital receipts, and birthday coupons via official WhatsApp.",
    tag: "Client Retention",
  },
  {
    icon: Zap,
    title: "0% Commission Booking",
    desc: "Embed booking on your website, Instagram bio, and Google Maps. Clients book in 3 taps, and you keep 100% of your service revenue.",
    tag: "Direct Bookings",
  },
  {
    icon: Users,
    title: "Stylist Commission Engine",
    desc: "Stylists can view their daily appointments and live commissions on their personal mobile app. Zero month-end disputes.",
    tag: "Staff Trust",
  },
  {
    icon: Package,
    title: "Recipe-Level Stock Control",
    desc: "Track consumption down to the gram for hair colors, shampoos, and spa kits. Get low-stock WhatsApp alerts before products run out.",
    tag: "Zero Leakage",
  },
  {
    icon: Building2,
    title: "Multi-Branch Owner View",
    desc: "Manage multiple outlets across Indian cities from one login. Compare branch revenues, staff performance, and central inventory.",
    tag: "Scalability",
  },
];

const COMPARISON_ROWS = [
  {
    feature: "Online Booking Commission",
    aura: "0% Commission (Keep 100% earnings)",
    others: "15% - 25% cut per booking",
    highlight: true,
  },
  {
    feature: "WhatsApp Communication",
    aura: "Official WhatsApp Cloud API built-in",
    others: "Extra third-party tool or manual typing",
    highlight: true,
  },
  {
    feature: "Billing & Checkout Speed",
    aura: "Under 5 seconds with dynamic UPI QR",
    others: "1-2 minutes clunky multi-step screens",
    highlight: false,
  },
  {
    feature: "Indian GST & Split Payment",
    aura: "Native 5% & 18% GST + Cash/UPI/Card split",
    others: "Manual tax calculations or complex setup",
    highlight: false,
  },
  {
    feature: "Stylist Transparent App",
    aura: "Dedicated stylist mobile app with live commissions",
    others: "Manual Excel sheets & month-end disputes",
    highlight: true,
  },
  {
    feature: "Inventory & Recipe Costing",
    aura: "Per-service consumption in grams/ml",
    others: "Only basic box/unit count (high shrinkage)",
    highlight: false,
  },
  {
    feature: "Data Migration",
    aura: "Free 15-minute import from Excel/old app",
    others: "Expensive migration fees or manual re-entry",
    highlight: false,
  },
];

const FAQS = [
  {
    q: "Why is Aura considered the best salon software in India?",
    a: "Aura is built specifically for Indian salon operations. Unlike legacy software or international tools that are clunky and expensive, Aura combines 5-second GST billing, 0% commission online booking, automated 2-way WhatsApp appointment reminders, transparent stylist commission tracking, and recipe-level inventory control in one lightning-fast platform starting at just ₹999/month.",
  },
  {
    q: "Does Aura charge any per-booking commission?",
    a: "No! Aura operates on a transparent, flat subscription model with absolutely 0% commission on any bookings made through your Instagram, website, or Google Business profile. You keep 100% of your earnings.",
  },
  {
    q: "Does Aura support Indian GST billing with split payment methods?",
    a: "Yes. Aura is 100% GST-ready for Indian tax rules. It automatically applies appropriate 5% or 18% GST with accurate SAC/HSN codes. During checkout, your front desk can easily split bills across UPI (PhonePe, GPay, Paytm), Cash, Credit Cards, and Salon Loyalty Wallets.",
  },
  {
    q: "How does the automated WhatsApp integration work?",
    a: "Aura connects directly with official WhatsApp APIs. When an appointment is scheduled, your customer immediately receives a branded confirmation. Automated reminders are dispatched 2 hours before the service to prevent no-shows. After checkout, digital invoices and Google review requests are sent automatically.",
  },
  {
    q: "Can I migrate my client database and product inventory from my old software?",
    a: "Yes. Aura's onboarding team provides free 1-on-1 data migration. We transfer your client phone numbers, visit history, service menus, packages, and inventory from Excel or any previous salon software in under 15 minutes.",
  },
  {
    q: "Can I manage multiple salon branches from one owner account?",
    a: "Yes! Aura's multi-outlet architecture allows salon owners to view real-time sales, live chair occupancy, staff productivity, and stock transfers across all branches from a single unified dashboard on desktop or mobile.",
  },
  {
    q: "How much does Aura salon software cost in India?",
    a: "Aura starts at ₹999/month for single-outlet salons with all essential features included (POS, online booking, WhatsApp CRM, and client records). Growth and multi-branch plans are available with advanced inventory and white-label branding.",
  },
];

export function BestSalonSoftwareClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="relative min-h-screen bg-[var(--aura-off-white,#faf9f6)] text-[var(--aura-heading,#1e1b4b)]">
      {/* Background decoration */}
      <GridBackground className="opacity-40" />

      {/* Hero Section */}
      <section className="relative pt-8 pb-16 sm:pt-10 sm:pb-24 lg:pt-28 border-b border-purple-100/80">
        <Container>
          {/* Top Trust Pill */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-200/80 bg-white/90 px-4 py-1.5 shadow-sm backdrop-blur-md">
              <span className="flex items-center text-amber-500">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              </span>
              <span className="text-xs font-bold text-purple-900 tracking-wide uppercase">
                #1 Rated Salon Software in India (2027)
              </span>
            </div>
          </div>

          {/* Main H1 Title */}
          <div className="mt-8 text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--aura-heading,#1e1b4b)] leading-[1.12]">
              Best Salon Software in India for{" "}
              <span className="bg-gradient-to-r from-purple-700 via-indigo-600 to-pink-600 bg-clip-text text-transparent">
                Modern Growth
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-neutral-600 leading-relaxed max-w-3xl mx-auto">
              Replace slow spreadsheets and commission-heavy aggregators. Aura is India&apos;s complete
              salon operating system: <strong>0% commission AI booking</strong>, <strong>5-second GST & UPI billing</strong>,
              <strong>automated WhatsApp reminders</strong>, and <strong>transparent stylist commissions</strong>.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/demo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-purple-700 px-8 py-4 text-base font-bold text-white shadow-lg shadow-purple-600/30 hover:bg-purple-800 hover:shadow-xl hover:shadow-purple-600/40 transition-all transform active:scale-95"
              >
                <span>Book Free 15-Min Live Demo</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-purple-200 bg-white px-7 py-4 text-base font-bold text-neutral-800 shadow-sm hover:border-purple-400 hover:bg-purple-50/50 transition-all"
              >
                <MessageCircle className="h-5 w-5 text-emerald-600" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Micro stats banner */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto text-left">
              <div className="rounded-2xl border border-purple-100 bg-white/80 p-4 shadow-sm backdrop-blur-xs">
                <div className="text-2xl font-black text-purple-700">₹0</div>
                <div className="text-xs font-semibold text-neutral-600 mt-0.5">Booking Commission</div>
              </div>
              <div className="rounded-2xl border border-purple-100 bg-white/80 p-4 shadow-sm backdrop-blur-xs">
                <div className="text-2xl font-black text-purple-700">&lt;5 Sec</div>
                <div className="text-xs font-semibold text-neutral-600 mt-0.5">GST & UPI Billing</div>
              </div>
              <div className="rounded-2xl border border-purple-100 bg-white/80 p-4 shadow-sm backdrop-blur-xs">
                <div className="text-2xl font-black text-purple-700">-78%</div>
                <div className="text-xs font-semibold text-neutral-600 mt-0.5">No-Show Drop</div>
              </div>
              <div className="rounded-2xl border border-purple-100 bg-white/80 p-4 shadow-sm backdrop-blur-xs">
                <div className="text-2xl font-black text-purple-700">1,200+</div>
                <div className="text-xs font-semibold text-neutral-600 mt-0.5">Indian Salons Trust Aura</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Feature Pillars Grid */}
      <section className="py-16 sm:py-24 bg-white">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
              Complete Indian Salon OS
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900">
              Everything Your Salon Needs to Run on Autopilot
            </h2>
            <p className="mt-3 text-neutral-600">
              Designed from the ground up for single studios, luxury hair salons, spas, and multi-city franchises.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VALUE_PROPS.map((prop, idx) => {
              const Icon = prop.icon;
              return (
                <div
                  key={idx}
                  className="group relative rounded-3xl border border-purple-100 bg-white p-7 shadow-sm hover:shadow-md hover:border-purple-300 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex p-3 rounded-2xl bg-purple-50 text-purple-700 group-hover:bg-purple-700 group-hover:text-white transition-colors">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wide text-purple-600 bg-purple-50 px-2.5 py-1 rounded-full">
                        {prop.tag}
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-neutral-900">{prop.title}</h3>
                    <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{prop.desc}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-neutral-100 flex items-center text-xs font-semibold text-purple-700 group-hover:text-purple-900">
                    <span>Explore workflow</span>
                    <ArrowRight className="h-3.5 w-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Product Screens Showcase */}
      <section className="py-16 sm:py-20 bg-white border-t border-purple-100/60">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
              Inside AuraShine CRM by AuraShine Infotech
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900">
              Built for Fast Indian Salon Counters
            </h2>
            <p className="mt-3 text-neutral-600">
              See the live owner dashboard, appointment calendar, GST split-UPI POS checkout, and membership tracking inside AuraShine CRM.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-sm">
            <div className="relative aspect-[16/7] w-full bg-purple-50">
              <Image
                src="/images/pages/best-salon-india-hero.jpg"
                alt="Modern Indian unisex salon and aesthetic studio powered by AuraShine CRM"
                fill
                loading="lazy"
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[
              {
                src: "/media/screenshots/dashboard-overview.png",
                title: "Live Owner & Multi-Branch Dashboard",
                alt: "AuraShine CRM live salon owner dashboard overview showing daily revenue and appointments",
              },
              {
                src: "/media/screenshots/appointments-calendar.png",
                title: "Smart Stylist Appointment Calendar",
                alt: "AuraShine CRM salon appointment calendar with stylist slots and walk-in tracking",
              },
              {
                src: "/media/screenshots/split-payment-dashboard.png",
                title: "5-Second GST & Split UPI POS Checkout",
                alt: "AuraShine CRM GST billing and split UPI card cash POS checkout screen",
              },
              {
                src: "/media/screenshots/memberships-overview.png",
                title: "Memberships, Packages & Client Loyalty",
                alt: "AuraShine CRM salon memberships prepaid packages and client retention screen",
              },
            ].map((screen) => (
              <figure
                key={screen.src}
                className="overflow-hidden rounded-3xl border border-purple-100 bg-purple-50/30 shadow-sm"
              >
                <div className="relative aspect-[16/10] w-full bg-white">
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="px-5 py-3.5 text-sm font-semibold text-neutral-800 border-t border-purple-100/70 bg-white">
                  {screen.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* Comparison Table: Aura vs Competitors */}
      <section className="py-16 sm:py-24 bg-purple-50/40 border-y border-purple-100/70">
        <Container size="default">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
              Why Aura Ranks #1
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900">
              Aura vs Conventional Salon Software
            </h2>
            <p className="mt-3 text-neutral-600">
              See why forward-thinking salon owners in Delhi, Mumbai, Bengaluru and across India are switching to Aura.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-purple-100 bg-purple-900 text-white">
                    <th className="p-4 sm:p-5 text-sm font-bold">Key Capability</th>
                    <th className="p-4 sm:p-5 text-sm font-extrabold bg-purple-800 text-amber-300">
                      ✨ Aura Salon CRM/POS
                    </th>
                    <th className="p-4 sm:p-5 text-sm font-semibold text-purple-200">
                      Legacy Software / Aggregators
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-100/80 text-sm">
                  {COMPARISON_ROWS.map((row, i) => (
                    <tr
                      key={i}
                      className={row.highlight ? "bg-purple-50/30 hover:bg-purple-50/60" : "hover:bg-neutral-50/60"}
                    >
                      <td className="p-4 sm:p-5 font-semibold text-neutral-900">{row.feature}</td>
                      <td className="p-4 sm:p-5 font-bold text-purple-900 bg-purple-50/50">
                        <div className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{row.aura}</span>
                        </div>
                      </td>
                      <td className="p-4 sm:p-5 text-neutral-500">
                        <div className="flex items-start gap-2">
                          <X className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                          <span>{row.others}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/compare"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-purple-700 hover:text-purple-900 underline underline-offset-4"
            >
              <span>See full in-depth feature-by-feature comparison</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Indian Cities Directory Pill Strip (SEO Internal Linking) */}
      <section className="py-14 bg-white border-b border-neutral-100">
        <Container>
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl font-bold text-neutral-900">
              Trusted by Salon Chains Across India
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-neutral-500">
              Explore city-specific salon management workflows built for local footfall and operations:
            </p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {CITY_PAGES.map((c) => (
              <Link
                key={c.slug}
                href={`/salon-software/${c.slug}`}
                className="rounded-full border border-neutral-200 bg-neutral-50/80 px-3.5 py-1.5 text-xs font-medium text-neutral-700 hover:border-purple-300 hover:bg-purple-50 hover:text-purple-800 transition-all"
              >
                📍 Salon Software in {c.name}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-16 sm:py-24 bg-white">
        <Container size="narrow">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700">Got Questions?</span>
            <h2 className="mt-2 text-3xl font-extrabold text-neutral-900">Frequently Asked Questions</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Clear answers to help you choose the best salon software for your business in India.
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-purple-100 bg-white overflow-hidden shadow-xs transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-neutral-900 hover:text-purple-700 transition-colors"
                  >
                    <span className="text-base sm:text-lg pr-4">{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-purple-600 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm text-neutral-600 leading-relaxed border-t border-purple-50">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Bottom Conversion Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-purple-900 via-indigo-950 to-purple-900 text-white relative overflow-hidden">
        <Container>
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-800/80 border border-purple-600/50 text-xs font-semibold text-purple-200 mb-6">
              <Award className="h-4 w-4 text-amber-400" />
              <span>Zero Risk • Free 1-on-1 Onboarding • Setup in 15 Minutes</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              Ready to Upgrade to India&apos;s Best Salon Operating System?
            </h2>
            <p className="mt-5 text-base sm:text-lg text-purple-200 leading-relaxed max-w-2xl mx-auto">
              Join 1,200+ salon owners saving hours every day, eliminating no-shows, and maximizing profits with Aura.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/demo"
                className="w-full sm:w-auto rounded-full bg-white px-8 py-4 text-base font-bold text-purple-950 shadow-xl hover:bg-neutral-100 transition-all transform active:scale-95"
              >
                Schedule Your Free Live Demo
              </Link>
              <Link
                href="/pricing"
                className="w-full sm:w-auto rounded-full border border-purple-400/60 bg-purple-800/40 px-7 py-4 text-base font-bold text-white hover:bg-purple-800/70 transition-all"
              >
                View Plans (From ₹999/mo)
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

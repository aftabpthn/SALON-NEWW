"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Globe, Mail, MapPin } from "lucide-react";
import { AuraLogo } from "@/components/ui/AuraLogo";
import { Container } from "@/components/ui/Container";

const CITIES_LIST = [
  { label: "Pune", href: "/salon-software/pune" },
  { label: "Mumbai", href: "/salon-software/mumbai" },
  { label: "Hyderabad", href: "/salon-software/hyderabad" },
  { label: "Bangalore", href: "/salon-software/bangalore" },
  { label: "Delhi NCR", href: "/salon-software/delhi" },
  { label: "Chennai", href: "/salon-software/chennai" },
  { label: "Kolkata", href: "/salon-software/kolkata" },
  { label: "Ahmedabad", href: "/salon-software/ahmedabad" },
  { label: "Jaipur", href: "/salon-software/jaipur" },
  { label: "Surat", href: "/salon-software/surat" },
  { label: "Chandigarh", href: "/salon-software/chandigarh" },
  { label: "Lucknow", href: "/salon-software/lucknow" },
  { label: "Kochi", href: "/salon-software/kochi" },
  { label: "Indore", href: "/salon-software/indore" },
];

const SOLUTIONS_GROUPS = [
  {
    title: "Salon & Grooming",
    links: [
      { label: "Salon Booking Software", href: "/features/appointments", desc: "Online booking & calendar for hair salons" },
      { label: "Salon POS Software", href: "/salon-pos-software", desc: "GST billing, payments & daily closing" },
      { label: "Salon CRM Software", href: "/salon-crm-software", desc: "Client 360, preferences & retention" },
      { label: "Salon Management Software", href: "/salon-management-software", desc: "Run booking, billing, staff & inventory together" },
      { label: "Pet Salon Booking Software", href: "/features/client-crm", desc: "Customer data & pet grooming profiles" },
    ],
  },
  {
    title: "Spa & Wellness",
    links: [
      { label: "Spa Management Software", href: "/spa-management-software", desc: "Rooms, therapists & prepaid packages" },
      { label: "Beauty Salon Software", href: "/beauty-salon-software", desc: "Services, packages & repeat visits" },
      { label: "Hair Salon Software", href: "/hair-salon-software", desc: "Colour notes, rebooking & retail sales" },
      { label: "Nail Salon Software", href: "/nail-salon-software", desc: "Technicians, add-ons & hygiene workflows" },
    ],
  },
  {
    title: "Clinics & Studios",
    links: [
      { label: "Skin Clinic Software", href: "/skin-clinic-software", desc: "Consultations, consent & session packages" },
      { label: "Bridal Salon Software", href: "/bridal-salon-software", desc: "Trials, deposits, artists & event dates" },
      { label: "Salon Inventory Software", href: "/salon-inventory-software", desc: "Batch, expiry & service recipe control" },
      { label: "Salon Chain Software", href: "/salon-chain-software", desc: "Multi-branch reports & SOP control" },
    ],
  },
  {
    title: "Key Players",
    links: [
      { label: "Software for Owners", href: "/owner-crm", desc: "Profit intelligence & multi-branch dashboards" },
      { label: "Software for Managers", href: "/features/staff-management", desc: "Track staff targets, commissions & payroll" },
      { label: "Software for Receptionists", href: "/features/billing", desc: "3-click GST POS billing & walk-in queues" },
      { label: "Software for Stylists", href: "/staff-app", desc: "Personal appointment roster & earnings view" },
      { label: "Software for Marketing Team", href: "/features/marketing-ai", desc: "2-way WhatsApp automation & winback flows" },
    ],
  },
];

const COUNTRIES = [
  "India", "United States", "United Arab Emirates", "Saudi Arabia", "Qatar", "Oman", "Kuwait", "Singapore", "United Kingdom"
];

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="aura-footer border-t border-[var(--aura-border)] bg-[#181224] text-white/80 pt-6 sm:pt-28 md:pt-32 pb-12 relative z-10">
      <Container size="wide">
        
        {/* =========================================================
            📱 MOBILE-ONLY FOOTER: Super clean, short, essential only
            ========================================================= */}
        <div className="block md:hidden text-center py-4 space-y-4">
          <Link href="/" className="inline-flex items-center justify-center" aria-label="Aura Salon OS Home">
            <AuraLogo
              alt="Aura Salon OS"
              width={112}
              height={36}
              className="h-9"
            />
          </Link>
          <p className="text-[11px] text-white/60 leading-relaxed max-w-xs mx-auto">
            Connected Salon Operating System. Fast GST billing, online booking & WhatsApp marketing.
          </p>
          <div className="text-[11px] text-white/60 leading-relaxed max-w-xs mx-auto space-y-1">
            <p className="font-semibold text-white/80">AuraShine Infotech</p>
            <p>Office No. 187, Ground Floor, Raghuleela Mall, Boraspada Road, Kandivali West, Mumbai, Maharashtra, India</p>
            <p>
              <a href="mailto:info@aurashinecrm.com" className="text-purple-200 hover:text-white underline-offset-2 hover:underline">
                info@aurashinecrm.com
              </a>
            </p>
          </div>

          {/* Quick Essential Mobile Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-semibold text-purple-200/90 pt-1">
            <Link href="/trial" className="hover:text-white">Start Free Trial</Link>
            <span className="text-white/20">·</span>
            <Link href="/pricing" className="hover:text-white">Pricing</Link>
            <span className="text-white/20">·</span>
            <Link href="/features" className="hover:text-white">Features</Link>
            <span className="text-white/20">·</span>
            <Link href="/help" className="hover:text-white">Help Center</Link>
            <span className="text-white/20">·</span>
            <Link href="/contact" className="hover:text-white">Contact</Link>
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col items-center gap-2 text-[10px] text-white/50">
            <div className="flex items-center gap-3">
              <Link href="/privacy" className="hover:text-white">Privacy</Link>
              <span>·</span>
              <Link href="/terms" className="hover:text-white">Terms</Link>
              <span>·</span>
              <Link href="/cookies" className="hover:text-white">Cookies</Link>
            </div>
            <p>© {new Date().getFullYear()} AuraShine CRM by AuraShine Infotech. All rights reserved.</p>
          </div>
        </div>

        {/* =========================================================
            💻 DESKTOP-ONLY FOOTER: 100% Full Unchanged Content
            ========================================================= */}
        <div className="hidden md:block">
          {/* Top Newsletter & Brand Header */}
          <div className="grid gap-10 lg:grid-cols-12 border-b border-white/10 pb-12">
            
            {/* Brand + Newsletter */}
            <div className="lg:col-span-4 space-y-4">
              <Link href="/" className="flex items-center" aria-label="Aura Salon OS Home">
                <AuraLogo
                  alt="Aura Salon OS"
                  width={160}
                  height={56}
                  className="h-14"
                />
              </Link>
              <p className="text-xs text-white/70 leading-relaxed max-w-sm">
                The connected salon & spa operating system. Automate online bookings, 3-click GST billing, staff payroll, inventory recipes, and 2-way WhatsApp marketing.
              </p>

              {/* Company Address & Email */}
              <div className="space-y-2 pt-1 text-xs text-white/70 max-w-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 text-purple-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">
                    <span className="font-semibold text-white/90">AuraShine Infotech:</span>{" "}
                    Office No. 187, Ground Floor, Raghuleela Mall, Boraspada Road, Kandivali West, Mumbai, Maharashtra, India
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-purple-300 shrink-0" aria-hidden="true" />
                  <a
                    href="mailto:info@aurashinecrm.com"
                    className="text-purple-200 hover:text-white transition-colors"
                  >
                    info@aurashinecrm.com
                  </a>
                </div>
              </div>

              {/* Newsletter Box */}
              <div className="pt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
                  Stay Updated
                </p>
                <p className="text-xs text-white/60 mb-3">
                  Subscribe to our newsletter for the latest salon industry updates and marketing insights.
                </p>
                {subscribed ? (
                  <div className="rounded-xl bg-emerald-500/20 border border-emerald-500/30 p-3 text-xs text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" /> You&apos;re subscribed! Welcome aboard.
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Enter your email..."
                      aria-label="Enter your email to subscribe to newsletter"
                      className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-white/40 outline-none focus:border-purple-400 focus:bg-white/15"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to newsletter"
                      className="shrink-0 rounded-xl bg-[var(--aura-purple)] px-4 py-2.5 text-xs font-bold text-white hover:bg-[var(--aura-purple-hover)] transition-colors cursor-pointer"
                    >
                      Subscribe
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Quick Links Group (Cities, About, Partners) */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#FFFFFF] mb-3">
                  Top Hubs
                </h3>
                <ul className="space-y-1.5 text-xs text-white/70">
                  {CITIES_LIST.slice(0, 7).map((city) => (
                    <li key={city.href}>
                      <Link href={city.href} className="hover:text-purple-300 transition-colors">
                        {city.label} Salons
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#FFFFFF] mb-3">
                  About & Resources
                </h3>
                <ul className="space-y-1.5 text-xs text-white/70">
                  <li><Link href="/about" className="hover:text-purple-300 transition-colors">About Us</Link></li>
                  <li><Link href="/blog" className="hover:text-purple-300 transition-colors">Salon Growth Blog</Link></li>
                  <li><Link href="/resources" className="hover:text-purple-300 transition-colors">Resource Hubs</Link></li>
                  <li><Link href="/use-cases" className="hover:text-purple-300 transition-colors">Use Cases</Link></li>
                  <li><Link href="/integrations" className="hover:text-purple-300 transition-colors">Integrations</Link></li>
                  <li><Link href="/help" className="hover:text-purple-300 transition-colors">Help Center</Link></li>
                  <li><Link href="/faq" className="hover:text-purple-300 transition-colors">FAQ</Link></li>
                  <li><Link href="/customers" className="hover:text-purple-300 transition-colors">Customer Stories</Link></li>
                  <li><Link href="/case-studies" className="hover:text-purple-300 transition-colors">Case Studies</Link></li>
                  <li><Link href="/calculators" className="hover:text-purple-300 transition-colors">Salon Calculators</Link></li>
                  <li><Link href="/templates" className="hover:text-purple-300 transition-colors">Templates</Link></li>
                  <li><Link href="/compare" className="hover:text-purple-300 transition-colors">Why Aura (Compare)</Link></li>
                  <li><Link href="/glossary" className="hover:text-purple-300 transition-colors">Glossary</Link></li>
                  <li><Link href="/pricing" className="hover:text-purple-300 transition-colors">Pricing Plans</Link></li>
                  <li><Link href="/contact" className="hover:text-purple-300 transition-colors">Contact Support</Link></li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#FFFFFF] mb-3">
                  For Business
                </h3>
                <ul className="space-y-1.5 text-xs text-white/70">
                  <li><Link href="/demo" className="hover:text-purple-300 transition-colors">Book a Demo</Link></li>
                  <li><Link href="/for" className="hover:text-purple-300 transition-colors">For Salon Teams</Link></li>
                  <li><Link href="/salon-software" className="hover:text-purple-300 transition-colors">City Pages</Link></li>
                  <li><Link href="/contact" className="hover:text-purple-300 transition-colors">Franchise Partner</Link></li>
                  <li><Link href="/contact" className="hover:text-purple-300 transition-colors">Affiliate Program</Link></li>
                  <li><Link href="/privacy" className="hover:text-purple-300 transition-colors">Data Privacy & Security</Link></li>
                  <li><Link href="/terms" className="hover:text-purple-300 transition-colors">Terms of Service</Link></li>
                </ul>
              </div>
            </div>

          </div>

          {/* Detailed Solutions by Segment */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 py-12 border-b border-white/10">
            {SOLUTIONS_GROUPS.map((group) => (
              <div key={group.title}>
                <h4 className="text-sm font-bold text-[#FFFFFF] mb-4 border-l-2 border-[var(--aura-purple)] pl-2.5">
                  {group.title}
                </h4>
                <ul className="space-y-3">
                  {group.links.map((item) => (
                    <li key={item.label}>
                      <Link href={item.href} className="group flex flex-col gap-0.5">
                        <p className="text-xs font-semibold text-white/90 group-hover:text-purple-300 transition-colors">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-white/50 group-hover:text-white/70 transition-colors line-clamp-2">
                          {item.desc}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Global Countries Served Bar */}
          <div className="py-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-white/60">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-purple-400" />
              <span className="font-semibold text-[#FFFFFF]">Serving Salons & Spas Across:</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {COUNTRIES.map((country, idx) => (
                <span key={country}>
                  <span className="hover:text-white transition-colors">{country}</span>
                  {idx < COUNTRIES.length - 1 && <span className="text-white/20 ml-4">|</span>}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="pt-6 pb-10 sm:pr-44 2xl:pr-0 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <p>© {new Date().getFullYear()} AuraShine CRM by AuraShine Infotech. All rights reserved. Made for Indian & Global Salons.</p>
            <div className="flex items-center gap-5">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
              <Link href="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>

      </Container>
    </footer>
  );
}

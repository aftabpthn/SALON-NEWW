"use client";

import { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowRight, Bot } from "lucide-react";
import { CTA_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { AuraLogo } from "@/components/ui/AuraLogo";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { GoogleTranslate } from "@/components/ui/GoogleTranslate";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

const MobileMenu = dynamic(() => import("./MobileMenu").then((m) => m.MobileMenu), { ssr: false });

/* ── Navigation Structure ──
   Maps old destinations into the new IA:
   Products → Owner CRM, Customer App, Staff App
   Solutions → Platform, Workflows
   Features → /features
   Pricing → /pricing
   Resources → Blog, FAQ, Contact
*/

type DropdownItem = { label: string; labelKey: string; href: string; description?: string; descriptionKey?: string };

type NavItem = {
  label: string;
  labelKey: string;
  href?: string;
  children?: DropdownItem[];
};

const NAV_ITEMS: NavItem[] = [
  { label: "Home", labelKey: "nav.home", href: "/" },
  {
    label: "Solutions",
    labelKey: "navigation.solutions",
    children: [
      { label: "Hair Salons & Barbershops", labelKey: "nav.hair-salons", href: "/solutions/hair-salon-software", description: "Smart chair booking, walk-in queues & fast POS billing" },
      { label: "Spas & Ayurvedic Wellness", labelKey: "nav.spas-wellness", href: "/solutions/spa-software", description: "Therapy suites, Panchakarma plans & dispensary control" },
      { label: "Nails, Lash & PMU Studios", labelKey: "nav.beauty-clinics", href: "/solutions/nail-salon-software", description: "Infill recall, digital consent waivers & photo dossiers" },
      { label: "Skin, Laser & Medspa Clinics", labelKey: "nav.medspa-clinics", href: "/solutions/skin-clinic-software", description: "Fitzpatrick charts, treatment series & clinical notes" },
      { label: "Tattoo, Pet & Mobile Studios", labelKey: "nav.specialized-studios", href: "/solutions/tattoo-studio-software", description: "Consent forms, breed size engine & travel buffers" },
      { label: "Browse All 36+ Industry Solutions →", labelKey: "nav.all-solutions", href: "/solutions", description: "Explore the complete industry vertical suite" },
    ],
  },
  {
    label: "Features",
    labelKey: "nav.features",
    children: [
      { label: "Online Booking & Scheduling", labelKey: "nav.appointments", href: "/features/appointments", description: "24/7 self-service booking & WhatsApp reminders" },
      { label: "POS & GST Invoicing", labelKey: "nav.billing", href: "/features/billing", description: "3-click checkout, split payments & GST bills" },
      { label: "Client CRM & Loyalty", labelKey: "nav.crm", href: "/features/client-crm", description: "Visit history, preferences & wallet points" },
      { label: "Staff Roster & Payroll", labelKey: "nav.staff", href: "/features/staff-management", description: "Shifts, biometric attendance & auto-commissions" },
      { label: "Inventory & Recipe Control", labelKey: "nav.inventory", href: "/features/inventory", description: "Stock deductions, auto-PO & low stock alerts" },
      { label: "Marketing AI & Automation", labelKey: "nav.marketing", href: "/features/marketing-ai", description: "2-way WhatsApp campaigns & winback journeys" },
      { label: "All Features Overview", labelKey: "nav.allFeatures", href: "/features", description: "Explore the complete operating suite" },
    ],
  },
  {
    label: "Products",
    labelKey: "navigation.products",
    children: [
      { label: "Platform Overview", labelKey: "nav.platform-overview", href: "/platform", description: "All-in-one connected salon operating system" },
      { label: "Owner CRM & POS", labelKey: "nav.owner-crm", href: "/owner-crm", description: "Front desk command center, billing & daily closing" },
      { label: "Customer Booking App", labelKey: "nav.customer-app", href: "/customer-app", description: "Pay-at-salon client booking & loyalty wallet" },
      { label: "Staff & Stylist App", labelKey: "nav.staff-app", href: "/staff-app", description: "Attendance, live schedule & commission tracking" },
      { label: "Operational Workflows", labelKey: "nav.workflows-page", href: "/workflows", description: "8-step automated salon lifecycle pipeline" },
    ],
  },
  {
    label: "Free Tools",
    labelKey: "navigation.tools",
    children: [
      { label: "18 Interactive ROI Calculators", labelKey: "nav.calculators", href: "/calculators", description: "CLV, break-even, color waste & commission calculators" },
      { label: "Salon SOPs & Policy Templates", labelKey: "nav.templates", href: "/templates", description: "Staff attendance policies, GST checklists & logs" },
      { label: "Global City Hubs (84+ Cities)", labelKey: "nav.city-hubs", href: "/salon-software", description: "London, New York, Dubai, Singapore, Delhi & more" },
      { label: "Why Aura (Platform Comparison)", labelKey: "nav.compare-hub", href: "/compare", description: "How Aura compares to conventional salon software" },
    ],
  },
  { label: "Pricing", labelKey: "nav.pricing", href: "/pricing" },
  {
    label: "Resources",
    labelKey: "navigation.resources",
    children: [
      { label: "Blog & Guides", labelKey: "nav.blog", href: "/blog", description: "Salon growth strategies & industry insights" },
      { label: "Help Center & Documentation", labelKey: "navigation.help", href: "/help", description: "38+ step-by-step guides & onboarding support" },
      { label: "Salon Glossary & Terms", labelKey: "navigation.glossary", href: "/glossary", description: "74+ salon management terms and metrics explained" },
      { label: "Customer Stories", labelKey: "nav.customers", href: "/customers", description: "See how top salons scale with Aura" },
      { label: "Contact Sales", labelKey: "navigation.contact", href: "/contact", description: "Get in touch with our salon consultants" },
    ],
  },
];

/* Flat list of all hrefs for mobile menu */
const ALL_NAV_LINKS = NAV_ITEMS.flatMap((item) =>
  item.children ? item.children.map((c) => ({ label: c.label, labelKey: c.labelKey, href: c.href })) : [{ label: item.label, labelKey: item.labelKey, href: item.href! }]
);

function isRouteActive(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

function isGroupActive(pathname: string, children?: DropdownItem[]) {
  if (!children) return false;
  return children.some((c) => isRouteActive(pathname, c.href));
}

/* ── Dropdown Component ── */
function NavDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const enter = () => { if (timeout.current) clearTimeout(timeout.current); setOpen(true); };
  const leave = () => { timeout.current = setTimeout(() => setOpen(false), 150); };

  /* Close on route change */
  useEffect(() => {
    const id = window.setTimeout(() => setOpen(false), 0);
    return () => window.clearTimeout(id);
  }, [pathname]);

  /* Close on outside click */
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const active = isGroupActive(pathname, item.children);

  return (
    <div ref={ref} className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={cn(
          "flex h-10 items-center gap-0.5 whitespace-nowrap rounded-lg px-1.5 py-1.5 text-[11.5px] font-extrabold leading-none transition-colors xl:h-11 xl:gap-1.5 xl:px-2.5 xl:text-[13.5px] min-[1440px]:text-[14px] min-[1600px]:text-[14.5px]",
          active ? "bg-white/15 text-white" : "text-white hover:bg-white/12"
        )}
      >
        {t(item.labelKey, item.label)}
        <ChevronDown className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")} aria-hidden="true" />
      </button>

      {open && (
        <div
          className="absolute left-0 top-full z-50 pt-2"
          onMouseEnter={enter}
          onMouseLeave={leave}
        >
          <div className="w-[320px] rounded-[14px] border border-[var(--aura-border)] bg-white p-2 shadow-[var(--aura-shadow-lg)]">
            {item.children!.map((child) => {
              const childActive = isRouteActive(pathname, child.href);
              return (
                <Link
                  key={child.href}
                  href={child.href}
                  onClick={() => setOpen(false)}
                  aria-current={childActive ? "page" : undefined}
                  className={cn(
                    "flex flex-col gap-1 rounded-[10px] px-3.5 py-2.5 transition-colors",
                    childActive
                      ? "bg-[var(--aura-lavender)] text-[var(--aura-purple)]"
                      : "hover:bg-[var(--aura-off-white)]"
                  )}
                >
                  <span className={cn("text-[14px] font-bold leading-snug", childActive ? "text-[var(--aura-purple)]" : "text-[var(--aura-heading)]")}>
                    {t(child.labelKey, child.label)}
                  </span>
                  {child.description && (
                    <span className="text-[13px] leading-relaxed text-[var(--aura-muted)]">{child.descriptionKey ? t(child.descriptionKey, child.description) : child.description}</span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Main Navbar ── */
export function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const handler = (e: MediaQueryListEvent) => { if (e.matches) setMobileOpen(false); };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <>
      <header
        className={cn(
          "relative lg:fixed inset-x-0 top-0 z-[9997] transition-all duration-300",
        )}
      >
        <div className="nav-zigzag-edge" aria-hidden="true" />
        <nav className="relative z-10 mx-auto flex h-20 max-w-[92rem] items-center justify-between gap-2 px-4 sm:px-6 lg:h-24 lg:px-5 lg:pr-[8.25rem] xl:h-28 xl:px-8 xl:pr-[9.5rem] 2xl:px-10 2xl:pr-[10rem]" aria-label={t("a11y.primaryNavigation")}>
          {/* Logo */}
          <Link href="/" className="flex shrink-0 h-full items-center self-center group" aria-label="Aura Salon OS Home">
            <AuraLogo
              alt="Aura Salon POS"
              width={160}
              height={56}
              className="my-auto h-10 sm:h-12 lg:h-9 lg:w-[104px] xl:h-14 xl:w-[160px] max-h-[80%] transition-transform duration-200 group-hover:scale-105"
              imgClassName="filter contrast-105 sm:drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)]"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center justify-center gap-0.5 lg:flex lg:flex-1 min-w-0 px-1 xl:gap-1 xl:px-2">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <NavDropdown key={item.label} item={item} pathname={pathname} />
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  aria-current={isRouteActive(pathname, item.href!) ? "page" : undefined}
                  className={cn(
                    "flex h-10 items-center whitespace-nowrap rounded-lg px-1.5 py-1.5 text-[11.5px] font-extrabold leading-none transition-colors xl:h-11 xl:px-2.5 xl:text-[13.5px] min-[1440px]:text-[14px] min-[1600px]:text-[14.5px]",
                    isRouteActive(pathname, item.href!)
                      ? "bg-white/15 text-white"
                      : "text-white hover:bg-white/12"
                  )}
                >
                  {t(item.labelKey, item.label)}
                </Link>
              )
            )}
          </div>

          {/* Desktop Right */}
          <div className="hidden shrink-0 items-center gap-1.5 xl:gap-2.5 lg:flex">
            <div className="hidden min-[1366px]:block">
              <GoogleTranslate id="google_translate_desktop" compact />
            </div>

            <a
              href={CTA_LINKS.login}
              className="flex h-9 items-center whitespace-nowrap rounded-full border border-white/20 bg-white/10 px-2.5 text-[12px] font-bold text-white transition-all hover:bg-white/20 hover:border-white/30 xl:h-10 xl:px-4 xl:text-[13.5px]"
            >
              {t("navigation.login")}
            </a>

            <LiquidButton asChild size="lg" className="h-9 rounded-full bg-white px-3 text-[12px] font-bold text-[#2D176F] hover:bg-[var(--aura-lavender)] xl:h-10 xl:px-4 xl:text-[14px]">
              <Link href={CTA_LINKS.demo}>
                {t("navigation.demo")}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </LiquidButton>

          </div>

          {/* Mobile hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={CTA_LINKS.login}
              className="flex min-h-10 items-center rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              {t("navigation.login")}
            </a>
            <Link
              href={CTA_LINKS.demo}
              className="hidden min-h-10 items-center rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#2D176F] shadow-sm sm:inline-flex"
            >
              {t("navigation.demo")}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className={cn(
                "grid h-11 w-11 place-items-center rounded-lg border transition-colors",
                mobileOpen
                  ? "border-[var(--aura-border)] bg-[var(--aura-lavender)] text-[var(--aura-purple)]"
                  : "border-white/18 text-white hover:bg-white/10"
              )}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {/* Aura AI — flush against the viewport right edge, outside the
            container padding, full header height (desktop only). */}
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("aura:open-chat"))}
          onMouseEnter={() => window.dispatchEvent(new Event("aura:open-chat"))}
          onFocus={() => window.dispatchEvent(new Event("aura:open-chat"))}
          className="absolute inset-y-0 right-0 hidden items-center gap-1.5 pl-3 pr-4 text-[12px] font-extrabold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/70 xl:gap-2 xl:pl-6 xl:pr-7 xl:text-[13px] lg:flex"
          aria-label="Open Aura AI assistant"
        >
          <span className="relative grid h-7 w-7 place-items-center rounded-full bg-gradient-to-tr from-[#6366F1] via-[#4F46E5] to-[#7C3AED]">
            <Bot className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full border-2 border-[#2D176F] bg-emerald-400" aria-hidden="true" />
          </span>
          Aura AI
        </button>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={NAV_ITEMS}
        ctaLinks={CTA_LINKS}
        pathname={pathname}
      />
    </>
  );
}

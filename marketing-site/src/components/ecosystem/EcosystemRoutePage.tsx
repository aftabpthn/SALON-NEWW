"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Monitor, Smartphone, UsersRound, Workflow } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ProductShell } from "@/components/ecosystem/ProductShell";
import { ProductMobileInteractive } from "./ProductMobileInteractive";
import { CTA_LINKS } from "@/lib/constants";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ECOSYSTEM_CONTENT, type EcosystemRole, type EcosystemRoute } from "@/lib/ecosystem-content";

const roleForRoute: Record<EcosystemRoute, EcosystemRole> = { platform: "flow", owner: "owner", customer: "customer", staff: "staff", workflows: "flow" };
const routeLinks = [
  { key: "platform", href: "/platform", icon: Workflow },
  { key: "owner", href: "/owner-crm", icon: Monitor },
  { key: "customer", href: "/customer-app", icon: Smartphone },
  { key: "staff", href: "/staff-app", icon: UsersRound },
] as const;

export function EcosystemRoutePage({ route }: { route: EcosystemRoute }) {
  const { language } = useLanguage();
  const copy = ECOSYSTEM_CONTENT[language as "en" | "hi"] ?? ECOSYSTEM_CONTENT.en;
  const page = copy.route[route];
  const role = roleForRoute[route];
  const panel = copy.tour.roles[role];
  return (
    <>
      <section className="relative overflow-hidden bg-aura-bg pb-20 pt-16 md:pt-24">
        <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(18,63,92,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(18,63,92,.055)_1px,transparent_1px)] [background-size:72px_72px]" aria-hidden="true" />
        <Container size="wide" className="relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
            <div><p className="text-[11px] font-bold uppercase tracking-[.2em] text-aura-primary">{page.eyebrow}</p><h1 className="mt-14 text-[clamp(2.6rem,5.6vw,5.6rem)] md:mt-[6.25rem] leading-[1.04] tracking-[-.03em] text-aura-text" style={{ fontFamily: "var(--font-editorial), Georgia, 'Times New Roman', serif" }}>
              {page.titleLines
                ? page.titleLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))
                : page.title}
            </h1><p className="mt-7 max-w-xl text-base leading-8 text-aura-text-secondary md:text-lg">{page.body}</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href={CTA_LINKS.demo} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-aura-primary px-6 text-sm font-semibold text-white">{copy.common.demo}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link><Link href="/workflows" className="inline-flex min-h-12 items-center justify-center rounded-full border border-aura-border-strong bg-white/60 px-6 text-sm font-semibold text-aura-text">{copy.ecosystem.roles.flow.label}</Link></div></div>
            <div className="min-w-0 rounded-[1.75rem] bg-aura-surface-muted p-3 sm:p-5"><ProductShell role={role} label={panel.label} eyebrow={panel.eyebrow} title={panel.title} body={panel.body} points={panel.points} note={panel.note} disclosure={page.disclosure} /></div>
          </div>
        </Container>
      </section>

      {/* 📱 Mobile Exclusive Compact View: Accordion Dropdowns + Horizontal Swipeable Ecosystem Apps */}
      <ProductMobileInteractive
        sections={page.sections}
        routeLinks={routeLinks.map((item) => ({
          key: item.key,
          href: item.href,
          icon: item.icon,
          eyebrow: copy.route[item.key].eyebrow,
        }))}
      />

      {/* 💻 Desktop View: 100% Unchanged (hidden on mobile) */}
      <div className="hidden md:block">
        <section className="bg-aura-surface py-20 md:py-28">
          <Container>
            <div className="grid gap-4 lg:grid-cols-3">
              {page.sections.map((section, index) => <article key={section.title} className="flex flex-col rounded-[1.5rem] border border-aura-border bg-white p-6 sm:p-8"><div className="flex items-center justify-between"><span className="text-[10px] font-bold uppercase tracking-[.14em] text-aura-primary">{String(index + 1).padStart(2, "0")}</span><span className="h-px w-12 bg-aura-primary-light" /></div><h2 className="mt-7 font-display text-3xl leading-tight text-aura-text">{section.title}</h2><p className="mt-3 text-sm leading-6 text-aura-text-secondary">{section.body}</p><ul className="mt-6 space-y-3">{section.items.map((item) => <li key={item} className="flex items-start gap-3 border-b border-aura-border pb-3 text-sm leading-6 text-aura-text-secondary last:border-0"><Check className="mt-1 h-4 w-4 shrink-0 text-aura-success" aria-hidden="true" />{item}</li>)}</ul>{section.note && <p className="mt-auto rounded-xl bg-aura-surface-muted p-4 text-xs leading-5 text-aura-text-muted"><strong className="mb-1 block text-aura-text-secondary">{copy.common.qualification}</strong>{section.note}</p>}</article>)}
            </div>
          </Container>
        </section>

        <section className="border-y border-aura-border bg-aura-bg-warm py-16">
          <Container><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{routeLinks.map((item) => { const Icon = item.icon; const linkedPage = copy.route[item.key]; return <Link key={item.key} href={item.href} className="group flex min-h-24 items-center gap-4 rounded-2xl border border-aura-border bg-aura-surface p-4 transition-colors hover:border-aura-border-strong"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-aura-primary-soft text-aura-primary"><Icon className="h-5 w-5" aria-hidden="true" /></span><span className="min-w-0"><strong className="block text-sm text-aura-text">{linkedPage.eyebrow}</strong><span className="mt-1 block text-xs text-aura-text-muted">{copy.common.explore}</span></span><ArrowRight className="ml-auto h-4 w-4 shrink-0 text-aura-text-muted transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link>; })}</div></Container>
        </section>

        <section className="bg-white py-16 border-b border-aura-border">
          <Container>
            <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
              {[
                {
                  src: "/images/pages/staff-commission-hero.jpg",
                  caption: "Stylist Mobile Workday & Live Schedule",
                  alt: "Indian hairstylist checking daily salon appointments on mobile",
                },
                {
                  src: "/media/screenshots/staff-availability.png",
                  caption: "Stylist Shift Roster & Availability",
                  alt: "AuraShine CRM staff availability and roster screen",
                },
                {
                  src: "/media/screenshots/tip-register-dashboard.png",
                  caption: "Live Commission & Tip Ledger",
                  alt: "AuraShine CRM live staff commission and tip register",
                },
              ].map((item) => (
                <figure key={item.src} className="overflow-hidden rounded-2xl border border-aura-border bg-aura-surface shadow-xs">
                  <div className="relative aspect-[16/10] w-full bg-white">
                    <Image src={item.src} alt={item.alt} fill loading="lazy" sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-top" />
                  </div>
                  <figcaption className="px-4 py-3 text-xs font-semibold text-aura-text border-t border-aura-border bg-white">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </section>
      </div>

      <section className="bg-aura-surface-muted py-20 text-center text-aura-text"><Container><div className="mx-auto grid h-24 w-24 place-items-center rounded-full border border-aura-primary/45" aria-hidden="true"><div className="grid h-16 w-16 place-items-center rounded-full border border-aura-border font-display text-3xl italic text-aura-primary">A</div></div><h2 className="mx-auto mt-7 max-w-3xl font-display text-[clamp(2.3rem,5vw,4.5rem)] leading-[1.04]">{copy.hero.title}</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-aura-text-muted">{copy.hero.body}</p><Link href={CTA_LINKS.demo} className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-aura-primary">{copy.common.demo}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></Container></section>
    </>
  );
}

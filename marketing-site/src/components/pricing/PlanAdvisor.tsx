"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { CTA_LINKS, PRICING_TIERS } from "@/lib/constants";

const capabilityKeys = ["staff", "inventory", "marketing", "finance", "api", "whiteLabel", "compliance"] as const;
type Capability = typeof capabilityKeys[number];

export function PlanAdvisor() {
  const { t } = useLanguage();
  const [branches, setBranches] = useState(1);
  const [team, setTeam] = useState(6);
  const [capabilities, setCapabilities] = useState<Capability[]>([]);
  const result = useMemo(() => {
    const enterprise = branches > 5 || capabilities.includes("whiteLabel") || capabilities.includes("compliance");
    const growth = branches > 1 || capabilities.some((item) => ["staff", "inventory", "marketing", "finance", "api"].includes(item));
    const index = enterprise ? 2 : growth ? 1 : 0;
    return { index, tier: PRICING_TIERS[index], reason: enterprise ? "advisor.enterpriseWhy" : growth ? "advisor.growthWhy" : "advisor.starterWhy" };
  }, [branches, capabilities]);
  const toggle = (capability: Capability) => setCapabilities((current) => current.includes(capability) ? current.filter((item) => item !== capability) : [...current, capability]);
  const planName = t(`pricing.tier.${result.index}.name`, result.tier.name);
  const price = result.tier.monthlyPrice > 0 ? `₹${result.tier.monthlyPrice.toLocaleString("en-IN")}${t("common.month")}` : t("common.custom");

  return (
    <section className="bg-aura-bg py-12 md:py-28">
      <Container>
        <SectionHeading badge={t("advisor.badge")} title={t("advisor.title")} subtitle={t("advisor.body")} />

        {/* Mobile View: Compact Accordion */}
        <div className="mt-8 md:hidden">
          <details className="group rounded-2xl border border-aura-border bg-white overflow-hidden shadow-sm">
            <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-bold text-sm text-[var(--aura-heading)] bg-[var(--aura-lavender)]/30">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[var(--aura-purple)]" />
                Find your recommended plan ({planName} - {price})
              </span>
              <span className="text-xs font-bold text-[var(--aura-purple)] group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <label className="text-xs font-semibold text-aura-text">
                  <span>{t("advisor.branches")}</span>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    aria-label={t("advisor.branches")}
                    value={branches}
                    onChange={(e) => setBranches(Math.min(100, Math.max(1, Number(e.target.value) || 1)))}
                    className="mt-1 w-full rounded-xl border border-aura-border bg-aura-surface-muted px-3 py-2 text-sm"
                  />
                </label>
                <label className="text-xs font-semibold text-aura-text">
                  <span>{t("advisor.team")}</span>
                  <input
                    type="number"
                    min="1"
                    max="1000"
                    aria-label={t("advisor.team")}
                    value={team}
                    onChange={(e) => setTeam(Math.min(1000, Math.max(1, Number(e.target.value) || 1)))}
                    className="mt-1 w-full rounded-xl border border-aura-border bg-aura-surface-muted px-3 py-2 text-sm"
                  />
                </label>
              </div>

              <div>
                <span className="text-xs font-semibold text-aura-text">{t("advisor.needs")}</span>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {capabilityKeys.map((capability) => (
                    <label
                      key={capability}
                      className={`flex items-center gap-2 rounded-xl border p-2 text-xs cursor-pointer ${
                        capabilities.includes(capability)
                          ? "border-aura-primary bg-aura-primary-soft text-aura-text"
                          : "border-aura-border text-aura-text-secondary"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={capabilities.includes(capability)}
                        onChange={() => toggle(capability)}
                        className="h-3.5 w-3.5 accent-aura-primary"
                      />
                      <span className="truncate">{t(`advisor.${capability}`)}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-[var(--aura-lavender)]/40 p-4 text-center">
                <span className="text-[10px] uppercase tracking-wider text-aura-text-muted font-bold">Recommended:</span>
                <h4 className="text-2xl font-extrabold text-[var(--aura-heading)] mt-0.5">{planName}</h4>
                <p className="text-xs font-semibold text-[var(--aura-purple)]">{price}</p>
                <p className="mt-2 text-xs text-[var(--aura-body)] leading-relaxed">{t(result.reason)}</p>
                <div className="mt-4 flex gap-2">
                  <a href={CTA_LINKS.demo} className="flex-1 inline-flex items-center justify-center py-2.5 rounded-full bg-[var(--aura-purple)] text-white text-xs font-bold shadow-sm">
                    {t("advisor.demo")}
                  </a>
                  <Link href="/contact" className="flex-1 inline-flex items-center justify-center py-2.5 rounded-full border border-[var(--aura-border)] bg-white text-xs font-semibold text-aura-text">
                    {t("advisor.contact")}
                  </Link>
                </div>
              </div>
            </div>
          </details>
        </div>

        {/* Desktop View */}
        <div className="mx-auto mt-12 hidden md:grid max-w-5xl overflow-hidden rounded-[1.5rem] border border-aura-border bg-white lg:grid-cols-[1.15fr_.85fr]">
          <form className="grid gap-6 p-5 sm:p-8" onSubmit={(event) => event.preventDefault()}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-aura-text"><span>{t("advisor.branches")}</span><input type="number" min="1" max="100" inputMode="numeric" value={branches} onChange={(event) => setBranches(Math.min(100, Math.max(1, Number(event.target.value) || 1)))} className="rounded-xl border border-aura-border bg-aura-surface-muted px-4 py-3 text-base outline-none focus:border-aura-primary focus:ring-2 focus:ring-aura-primary-soft" /></label>
              <label className="grid gap-2 text-sm font-semibold text-aura-text"><span>{t("advisor.team")}</span><input type="number" min="1" max="1000" inputMode="numeric" value={team} onChange={(event) => setTeam(Math.min(1000, Math.max(1, Number(event.target.value) || 1)))} className="rounded-xl border border-aura-border bg-aura-surface-muted px-4 py-3 text-base outline-none focus:border-aura-primary focus:ring-2 focus:ring-aura-primary-soft" /></label>
            </div>
            <fieldset><legend className="text-sm font-semibold text-aura-text">{t("advisor.needs")}</legend><div className="mt-3 grid gap-2 sm:grid-cols-2">{capabilityKeys.map((capability) => <label key={capability} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 text-sm transition-colors ${capabilities.includes(capability) ? "border-aura-primary bg-aura-primary-soft text-aura-text" : "border-aura-border text-aura-text-secondary hover:bg-aura-surface-muted"}`}><input type="checkbox" checked={capabilities.includes(capability)} onChange={() => toggle(capability)} className="h-4 w-4 accent-aura-primary" /><span>{t(`advisor.${capability}`)}</span></label>)}</div></fieldset>
            <p className="text-xs leading-5 text-aura-text-muted">{t("advisor.teamNote")} ({team})</p>
          </form>
          <aside className="flex flex-col bg-aura-bg p-6 text-aura-text sm:p-8" aria-live="polite" aria-atomic="true">
            <CheckCircle2 className="h-6 w-6 text-aura-primary" aria-hidden="true" /><p className="mt-5 text-xs uppercase tracking-[.14em] text-aura-text-muted">{t("advisor.recommendation")}</p><h3 className="mt-2 font-display text-4xl font-normal">{planName}</h3><p className="mt-2 text-lg font-semibold text-aura-text">{t("advisor.from")} {price}</p><div className="mt-6 border-t border-aura-border pt-5"><strong className="text-xs uppercase tracking-wider text-aura-text-muted">{t("advisor.why")}</strong><p className="mt-2 text-sm leading-6 text-aura-text-secondary">{t(result.reason)}</p></div><div className="mt-auto flex flex-col gap-3 pt-8"><a href={CTA_LINKS.demo} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-aura-primary">{t("advisor.demo")}<ArrowRight className="h-4 w-4" /></a><Link href="/contact" className="inline-flex min-h-11 items-center justify-center rounded-full border border-aura-border px-5 text-sm text-aura-text-secondary hover:bg-aura-surface">{t("advisor.contact")}</Link></div>
          </aside>
        </div>
      </Container>
    </section>
  );
}

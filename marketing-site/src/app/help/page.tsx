import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { HELP_TOPICS } from "@/lib/authority-assets";
import { SITE_URL } from "@/lib/site";

export const metadata = {
  title: "Aura Help Center — Salon CRM/POS Setup Guides",
  description: "Help topics for setting up Aura salon CRM, POS, booking, staff, inventory, reports and security workflows.",
  alternates: { canonical: `${SITE_URL}/help` },
};
export default function HelpPage() {
  return (
    <section className="bg-white py-16 md:py-28">
      <Container>
        <h1 className="text-3xl font-bold tracking-[-0.04em] md:text-4xl">Aura help center</h1>
        <p className="mt-3 max-w-2xl text-sm md:text-base text-[var(--aura-body)]">
          Setup and workflow guidance for salon teams using Aura.
        </p>

        {/* Mobile Swipeable View */}
        <div className="mt-6 md:hidden">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--aura-purple)]">
              Topics ({HELP_TOPICS.length})
            </span>
            <span className="text-[11px] text-[var(--aura-muted)]">Swipe →</span>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-4 pt-1 scrollbar-none snap-x snap-mandatory -mx-4 px-4">
            {HELP_TOPICS.map((item) => (
              <Link
                key={item.slug}
                href={`/help/${item.slug}`}
                className="w-[68vw] max-w-[240px] shrink-0 snap-start rounded-2xl border border-[var(--aura-border)] bg-white p-4 shadow-sm"
              >
                <div className="text-xs font-bold text-[var(--aura-purple)] uppercase tracking-wider mb-1">Guide</div>
                <div className="text-sm font-bold text-[var(--aura-heading)] leading-snug">{item.title}</div>
                <div className="mt-2 text-xs font-semibold text-[var(--aura-purple)]">View Setup →</div>
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop Grid View */}
        <div className="mt-10 hidden md:grid gap-4 md:grid-cols-4">
          {HELP_TOPICS.map((item) => (
            <Link
              key={item.slug}
              href={`/help/${item.slug}`}
              className="rounded-2xl border border-[var(--aura-border)] p-4 text-sm font-semibold hover:border-[var(--aura-purple)]/40 hover:bg-[var(--aura-lavender)]/20 transition-all"
            >
              {item.title}
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

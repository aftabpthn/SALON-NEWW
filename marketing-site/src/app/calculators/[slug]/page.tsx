import { Container } from "@/components/ui/Container";
import { CALCULATORS } from "@/lib/authority-assets";
import { SITE_URL } from "@/lib/site";
import { CalculatorClient } from "../CalculatorClient";
import { TrustSignals } from "@/components/seo/TrustSignals";
import Link from "next/link";
import { Breadcrumbs, breadcrumbJsonLdFromCrumbs } from "@/components/seo/Breadcrumbs";

export function generateStaticParams() { return CALCULATORS.map((item) => ({ slug: item.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = CALCULATORS.find((entry) => entry.slug === slug);
  const title = item?.title ? `${item.title}` : "Salon Calculator";
  const description = item
    ? `Calculate ${item.title.toLowerCase()} for your salon. Free interactive calculator with industry benchmarks, formula & operational guidance by Aura.`
    : "Free interactive salon business calculator with industry formulas by Aura.";
  return {
    title,
    description: description.slice(0, 155),
    alternates: { canonical: `${SITE_URL}/calculators/${slug}` },
  };
}

export default async function CalculatorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = CALCULATORS.find((entry) => entry.slug === slug) ?? CALCULATORS[0];
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Calculators", href: "/calculators" },
    { name: item.title, href: `/calculators/${slug}` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: item.title,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLdFromCrumbs(crumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-[var(--aura-off-white)] py-28">
        <Container size="narrow">
          <Breadcrumbs crumbs={crumbs} />
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--aura-purple)]">
            Calculator
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-[-0.04em]">{item.title}</h1>
          <p className="mt-5 text-[var(--aura-body)]">
            Inputs: {item.inputs.join(", ")}. Formula: {item.formula}. Use this interactive tool to model your salon numbers, benchmark against Indian industry standards, and track actual performance inside Aura Salon OS.
          </p>
          <TrustSignals />
          <CalculatorClient slug={slug} />

          {/* Detailed Formula & Methodology */}
          <div className="mt-8 rounded-3xl bg-white p-6 shadow-[var(--aura-shadow-sm)]">
            <h2 className="text-lg font-bold text-[var(--aura-heading)]">Formula Breakdown &amp; Calculation Method</h2>
            <p className="mt-2 text-sm text-[var(--aura-body)] leading-relaxed">
              To accurately evaluate <strong>{item.title.toLowerCase()}</strong>, salons track key operational inputs: {item.inputs.join(", ")}. The governing formula applied across modern salon management systems is:
            </p>
            <div className="my-4 rounded-xl bg-[var(--aura-off-white)] p-3 font-mono text-xs font-semibold text-[var(--aura-purple)] border border-[var(--aura-border)]">
              {item.formula.toUpperCase()}
            </div>
            <p className="text-sm text-[var(--aura-body)] leading-relaxed">
              When salons calculate this manually on spreadsheets or registers, numbers quickly drift due to delayed invoice entries, untracked split payments, and missing inventory batch deductions. Automating this calculation provides daily operational visibility and helps managers identify leakage before month-end closing.
            </p>
          </div>

          {/* Industry Benchmarks */}
          <div className="mt-8 rounded-3xl bg-white p-6 shadow-[var(--aura-shadow-sm)]">
            <h2 className="text-lg font-bold text-[var(--aura-heading)]">Indian Salon Industry Benchmarks (Mumbai, Pune, Bengaluru &amp; Pan-India)</h2>
            <p className="mt-2 text-sm text-[var(--aura-body)] leading-relaxed">
              Based on operational data across premium hair salons, ladies beauty parlours, barbershops, and aesthetic skin clinics across India:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--aura-body)]">
              <li>
                <strong>Tier-1 Metros (Mumbai, Bengaluru, Delhi NCR):</strong> High-volume salons target 65%–78% chair utilization, an average retail product attachment of 12%–18%, and client no-show rates strictly below 5% with automated WhatsApp confirmations.
              </li>
              <li>
                <strong>Growth Hubs (Pune, Hyderabad, Ahmedabad):</strong> Standalone salons average ₹850–₹1,800 ticket sizes, with staff commission structures between 10%–22% depending on service margin and chemical usage thresholds.
              </li>
              <li>
                <strong>Multi-Outlet Chains:</strong> Centralized inventory monitoring keeps chemical wastage below 3% using gram-level recipe consumption rather than flat salon estimates.
              </li>
            </ul>
          </div>

          {/* Automation with Aura */}
          <div className="mt-8 rounded-3xl bg-white p-6 shadow-[var(--aura-shadow-sm)]">
            <h2 className="text-lg font-bold text-[var(--aura-heading)]">How Aura Salon OS Automates This Metric</h2>
            <p className="mt-2 text-sm text-[var(--aura-body)] leading-relaxed">
              Instead of manually calculating <em>{item.title.toLowerCase()}</em> every week, Aura connects your 5-second GST POS billing, 0% commission online booking, biometric staff attendance, and recipe inventory into a live analytics dashboard:
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--aura-border)] p-3 bg-[var(--aura-off-white)]/50">
                <h3 className="text-xs font-bold text-[var(--aura-heading)]">Real-Time Data Sync</h3>
                <p className="mt-1 text-xs text-[var(--aura-body)]">Every bill, payment split (UPI, card, cash), and booking automatically updates your operating metrics without manual reconciliation.</p>
              </div>
              <div className="rounded-xl border border-[var(--aura-border)] p-3 bg-[var(--aura-off-white)]/50">
                <h3 className="text-xs font-bold text-[var(--aura-heading)]">Automated WhatsApp Alerts</h3>
                <p className="mt-1 text-xs text-[var(--aura-body)]">Owners and store managers receive daily closing summaries, low-stock warnings, and staff commission reports straight on WhatsApp.</p>
              </div>
            </div>
          </div>

          {/* Related tools */}
          <div className="mt-8 rounded-3xl bg-white p-6 shadow-[var(--aura-shadow-sm)]">
            <h2 className="font-bold">Related tools</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {CALCULATORS.filter((entry) => entry.slug !== slug)
                .slice(0, 4)
                .map((entry) => (
                  <Link
                    key={entry.slug}
                    href={`/calculators/${entry.slug}`}
                    className="rounded-full border border-[var(--aura-border)] px-3 py-1 text-xs font-semibold hover:border-[var(--aura-purple)] hover:text-[var(--aura-purple)] transition-colors"
                  >
                    {entry.title}
                  </Link>
                ))}
            </div>
          </div>

          {/* How to use */}
          <div className="mt-8 rounded-3xl bg-white p-6 shadow-[var(--aura-shadow-sm)]">
            <h2 className="font-bold">How to use it</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-[var(--aura-body)]">
              <li>Enter your current salon numbers in the input fields above.</li>
              <li>Analyze your modeled results against the industry benchmarks listed.</li>
              <li>Use Aura reports to replace manual estimates with verified POS and inventory actuals.</li>
            </ol>
          </div>
        </Container>
      </section>
    </>
  );
}

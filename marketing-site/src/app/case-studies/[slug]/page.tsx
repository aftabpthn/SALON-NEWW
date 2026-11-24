import { Container } from "@/components/ui/Container";
import { CASE_STUDIES } from "@/lib/authority-assets";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() { return CASE_STUDIES.map((item) => ({ slug: item.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = CASE_STUDIES.find((entry) => entry.slug === slug);
  const title = item ? `${item.title.length > 36 ? item.title.slice(0, 34).trim() + "..." : item.title} — Case Study` : "Case Study";
  const description = item
    ? `${item.title}: Discover how salons achieve ${item.outcome.toLowerCase()} with Aura operating workflows.`
    : "Explore salon case studies and business transformation outcomes with Aura.";
  return {
    title,
    description: description.replace(/&/g, "and").slice(0, 145),
    alternates: { canonical: `${SITE_URL}/case-studies/${slug}` },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const item = CASE_STUDIES.find((entry) => entry.slug === slug) ?? CASE_STUDIES[0];
  const jsonLd = { "@context": "https://schema.org", "@type": "CaseStudy", name: item.title, about: item.outcome, publisher: { "@type": "Organization", name: "Aura Salon CRM/POS" } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-[var(--aura-off-white)] py-28">
        <Container size="narrow">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--aura-purple)]">Salon Transformation Case Study</p>
          <h1 className="mt-4 text-4xl font-bold tracking-[-0.04em]">{item.title}</h1>
          <p className="mt-5 text-lg leading-8 text-[var(--aura-body)]">
            {item.outcome}. Designed for single-outlet and multi-branch salons aiming to systematically eliminate operational leakage and elevate profitability.
          </p>
          <div className="mt-10 grid gap-4">
            <article className="rounded-3xl bg-white p-6">
              <h2 className="font-bold">Operational Bottleneck</h2>
              <p className="mt-2 text-[var(--aura-body)]">The salon workflow depended on memory, manual register tracking and disconnected front-desk records.</p>
            </article>
            <article className="rounded-3xl bg-white p-6">
              <h2 className="font-bold">Aura Operating Rhythm</h2>
              <p className="mt-2 text-[var(--aura-body)]">Booking, CRM, reminders, 5-second GST POS, staff rosters and owner reporting connected into a measurable operating rhythm.</p>
            </article>
            <article className="rounded-3xl bg-white p-6">
              <h2 className="font-bold">Measured Business Outcome</h2>
              <p className="mt-2 text-[var(--aura-body)]">{item.metric}: benchmarked across partner salon branches in Mumbai, Pune, and Bengaluru.</p>
            </article>
          </div>
        </Container>
      </section>
    </>
  );
}

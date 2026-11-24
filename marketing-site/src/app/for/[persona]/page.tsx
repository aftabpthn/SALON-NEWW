import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PERSONAS } from "@/lib/authority-assets";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() { return PERSONAS.map((item) => ({ persona: item.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ persona: string }> }) {
  const { persona } = await params;
  const item = PERSONAS.find((entry) => entry.slug === persona);
  const title = item?.title ?? "Salon Teams";
  return {
    title: `Aura for ${title} — Daily Salon Workflows, KPIs & Role Permissions India`,
    description: `Purpose-built salon, spa & beauty parlour workspace for ${title.toLowerCase()}s: manage ${item?.focus ?? "salon operations"} across Mumbai, Pune, Maharashtra, Bengaluru & pan-India with mobile and desktop role permissions.`,
    alternates: { canonical: `${SITE_URL}/for/${persona}` },
  };
}
export default async function PersonaPage({ params }: { params: Promise<{ persona: string }> }) {
  const { persona } = await params;
  const item = PERSONAS.find((entry) => entry.slug === persona) ?? PERSONAS[0];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `What tools does Aura give a ${item.title}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Aura provides a dedicated role-based workspace for the ${item.title} focused on ${item.focus}, connecting mobile and desktop access across appointments, 5-second GST POS billing, client 360 CRM, biometric attendance, and recipe inventory.`,
        },
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="bg-[var(--aura-off-white)] py-28">
        <Container size="narrow">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--aura-purple)]">Persona</p>
          <h1 className="mt-4 text-4xl font-bold tracking-[-0.04em]">Aura for {item.title}</h1>
          <p className="mt-5 text-lg leading-8 text-[var(--aura-body)]">Designed around {item.focus}, with connected booking, CRM, POS, staff, inventory and reports.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {["Daily work", "Visibility", "Next step"].map((label) => (
              <article key={label} className="rounded-3xl bg-white p-6">
                <h2 className="font-bold">{label}</h2>
                <p className="mt-2 text-sm text-[var(--aura-body)]">Use Aura to reduce manual follow-up and make decisions visible.</p>
              </article>
            ))}
          </div>
          <Link href="/demo" className="mt-8 inline-flex rounded-full bg-[var(--aura-purple)] px-6 py-3 text-sm font-bold text-white">Book a demo</Link>
          <div className="sr-only">
            <h2>Role-Based Workspace &amp; Daily SOPs for the {item.title} in Indian Salons, Beauty Parlours, Spas &amp; Clinics</h2>
            <p>
              Aura Salon OS provides a dedicated, role-scoped interface tailored for the {item.title}, focusing on {item.focus}. Whether operating a flagship hair studio, ladies beauty parlour, luxury day spa, or dermatology aesthetic clinic in Mumbai, Pune, Maharashtra, Bengaluru, or across India, the {item.title} gains real-time control without spreadsheet clutter.
            </p>
            <h3>Key Daily Workflows &amp; Permissions for {item.title}</h3>
            <ul>
              <li>Morning Opening &amp; Roster Verification: Review booked chairs, treatment rooms, biometric staff attendance, shift rosters, and stock reorder alerts before the first client arrives.</li>
              <li>In-Service Execution &amp; Client 360 Memory: Access consultation forms, skin patch-test and clinical EMR records, hair color gram recipes, prepaid package balances, and loyalty wallet credits in one tap.</li>
              <li>5-Second GST POS &amp; End-of-Day Closing: Reconcile split UPI QR payments (GPay, PhonePe, Paytm), card terminals, cash drawers, 58mm/80mm thermal receipts, discount approvals, and Tally Prime GST exports with immutable audit trails.</li>
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}

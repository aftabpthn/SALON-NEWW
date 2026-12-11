"use client";

import Image from "next/image";
import TrialSignupWizard from "@/components/trial/TrialSignupWizard";
import { Container } from "@/components/ui/Container";

export default function DemoPageClient() {
  return (
    <>
      <TrialSignupWizard />
      <section className="border-t border-[var(--aura-border)] bg-white py-12">
        <Container>
          <div className="mx-auto grid max-w-4xl items-center gap-8 rounded-3xl border border-[var(--aura-border)] bg-[var(--aura-off-white)] p-6 md:grid-cols-[1.1fr_0.9fr] md:p-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--aura-purple)]">
                1-on-1 Onboarding by AuraShine Infotech
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[var(--aura-heading)]">
                Guided 15-Minute Live Salon Setup
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--aura-body)]">
                Our onboarding specialists migrate your service menu, client history, GST slabs, and staff commission rules live on a video walkthrough — zero downtime for your front desk.
              </p>
            </div>
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-[var(--aura-border)] bg-white">
              <Image
                src="/images/pages/onboarding-specialist.jpg"
                alt="AuraShine Infotech product specialist guiding a salon owner on a live video demo"
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

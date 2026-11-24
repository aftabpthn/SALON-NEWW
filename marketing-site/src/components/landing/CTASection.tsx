"use client";

import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { CTA_LINKS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { LandingDecor } from "./LandingDecor";
import { MagneticElement } from "@/components/ui/MagneticElement";

function CTABackgroundOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden="true">
      {/* Primary ambient floating aura */}
      <div
        className="absolute -top-12 -left-20 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle_at_center,rgba(93,63,194,0.32)_0%,rgba(123,87,234,0.18)_40%,transparent_70%)] blur-3xl animate-float-slow"
        style={{ transform: "translate3d(0,0,0)" }}
      />
      {/* Secondary accent orb */}
      <div
        className="absolute -bottom-16 -right-16 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(155,127,230,0.25)_0%,rgba(93,63,194,0.12)_45%,transparent_70%)] blur-3xl animate-float-slow"
        style={{ animationDelay: "-3.5s", transform: "translate3d(0,0,0)" }}
      />
      {/* Center subtle glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(93,63,194,0.18)_0%,transparent_70%)] blur-3xl"
        style={{ transform: "translate3d(-50%,-50%,0)" }}
      />
    </div>
  );
}

export function CTASection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-[#1D1B2F] via-[#1A1230] to-[#0D0A14]">
      {/* Hardware-accelerated CSS Background */}
      <CTABackgroundOrbs />

      {/* Gradient mesh */}
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(93,63,194,0.08)_0%,rgba(123,87,234,0.05)_50%,rgba(155,127,230,0.03)_100%)]" />
      </div>

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none -z-10"
        style={{ backgroundImage: "radial-gradient(circle, #5D3FC2 1px, transparent 1px)", backgroundSize: "60px 60px" }}
        aria-hidden="true"
      />

      <LandingDecor variant="cta" />

      <Container className="relative z-10">
        <div className="relative mx-auto max-w-4xl text-center">
          {/* Badge */}
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-[.14em] text-white mb-6 backdrop-blur-sm relative z-10">
            START YOUR TRANSFORMATION
          </span>

          {/* Headline */}
          <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-white !text-white text-balance relative z-10">
            <span className="block">
              Ready to transform how you run your salon?
            </span>
          </h2>

          {/* Subheadline */}
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-zinc-300 relative z-10">
            Join 15,000+ salons running on Aura. Start your free 7-day trial with instant setup and automated access.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row relative z-10">
            <MagneticElement strength={0.4} className="block">
              <Link
                href={CTA_LINKS.trial}
                className="btn-glow inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[var(--aura-purple)] px-8 text-base font-bold text-white shadow-[0_14px_42px_rgba(93,63,194,0.35)] transition-all duration-300 hover:bg-[var(--aura-purple-hover)] hover:shadow-[0_20px_50px_rgba(93,63,194,0.5)] hover:-translate-y-1 active:translate-y-0"
              >
                Start Free 7-Day Trial
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </MagneticElement>
            <MagneticElement strength={0.3} className="block">
              <Link
                href="/contact"
                className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/20 hover:-translate-y-1 active:translate-y-0"
              >
                Contact Us
              </Link>
            </MagneticElement>
          </div>

          {/* Feature Pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-zinc-300 relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/10 px-4 py-2 backdrop-blur-sm">
              <Check className="h-4 w-4 text-emerald-400" />
              Free 15-min demo
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/10 px-4 py-2 backdrop-blur-sm">
              <Check className="h-4 w-4 text-emerald-400" />
              Full data migration
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/10 px-4 py-2 backdrop-blur-sm">
              <Check className="h-4 w-4 text-emerald-400" />
              No credit card needed
            </span>
          </div>

          {/* Trust indicator */}
          <div className="mt-12 flex items-center justify-center gap-4 text-xs text-zinc-400 relative z-10">
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-amber-400" />
              <span>Trusted by 2,000+ salons across India</span>
            </div>
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="w-2 h-2 rounded-full bg-white/20" />
              ))}
            </div>
          </div>
        </div>
      </Container>

      <style jsx global>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0); }
          33% { transform: translate(20px, -15px); }
          66% { transform: translate(-15px, 20px); }
        }
        .animate-float-slow { animation: float-slow 8s ease-in-out infinite; }
      `}</style>
    </section>
  );
}
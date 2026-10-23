"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";
import { Check, ArrowRight, Sparkles, ToggleLeft, ToggleRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LandingDecor } from "./LandingDecor";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PLANS = [
  {
    name: "Starter",
    monthly: 999,
    yearly: 799,
    subtitle: "Perfect for solo stylists",
    popular: false,
    features: [
      "1 Branch",
      "Unlimited Appointments",
      "Basic Reporting",
      "Standard Support",
    ],
  },
  {
    name: "Growth",
    monthly: 2499,
    yearly: 1999,
    subtitle: "For growing salons",
    popular: true,
    features: [
      "Up to 5 Branches",
      "Staff Targets & Commissions",
      "Live Inventory Management",
      "Memberships & Wallets",
      "Priority WhatsApp Support",
    ],
  },
  {
    name: "Enterprise",
    monthly: 0,
    yearly: 0,
    subtitle: "For salon chains",
    popular: false,
    features: [
      "Unlimited Branches",
      "Cross-Branch Loyalty",
      "Executive Analytics",
      "Custom Roles & Permissions",
      "Dedicated Account Manager",
    ],
  },
];

function PricingCard({ plan, index, isYearly, isPopular }: { plan: typeof PLANS[0]; index: number; isYearly: boolean; isPopular: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const priceRef = useRef<HTMLSpanElement>(null);

  const price = isYearly ? plan.yearly : plan.monthly;
  const period = isYearly ? "/mo (billed yearly)" : "/mo";

  useGSAP(() => {
    if (!cardRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current!, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: index * 0.1,
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, cardRef);
    return () => ctx.revert();
  }, [index]);

  // Price transition
  useEffect(() => {
    if (!priceRef.current) return;
    gsap.to(priceRef.current, {
      opacity: 0,
      y: -10,
      duration: 0.15,
      ease: "power2.in",
      onComplete: () => {
        if (priceRef.current) {
          priceRef.current.textContent = price === 0 ? "Custom" : `₹${price.toLocaleString()}${period}`;
        }
        gsap.fromTo(priceRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" });
      },
    });
  }, [price, isYearly, period]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!cardRef.current || isPopular) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 5,
      rotateY: (x - 0.5) * 5,
    });
  }, [isPopular]);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setIsHovered(false);
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: isPopular ? "perspective(1000px) rotateX(0deg) rotateY(0deg)" : `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transformStyle: "preserve-3d",
        willChange: "transform, box-shadow",
      }}
      className={`relative flex flex-col justify-between rounded-2xl border p-8 transition-all duration-500 ${
        isPopular
          ? "shadow-[0_32px_80px_rgba(93,63,194,0.25)] border-[var(--aura-purple)] bg-white ring-2 ring-[var(--aura-purple)]/20 lg:-translate-y-2"
          : "border-[var(--aura-border)] bg-white shadow-[var(--aura-shadow-sm)] hover:shadow-[var(--aura-shadow-md)] hover:-translate-y-1"
      }`}
    >
      {/* Popular Badge with breathing glow */}
      {isPopular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-[var(--aura-purple)] px-4 py-1 text-[11px] font-bold text-white shadow-[0_8px_24px_rgba(93,63,194,0.4)] animate-pulse-gentle">
          <Sparkles className="h-3 w-3 animate-spin-slow" />
          Most Popular
        </div>
      )}

      {/* Floating orb for popular */}
      {isPopular && (
        <div className="absolute -top-10 -right-10 w-20 h-20 rounded-full bg-[var(--aura-purple)]/10 blur-2xl pointer-events-none animate-float-slow" />
      )}

      <div className="relative z-10" style={{ transformStyle: "preserve-3d" }}>
        <h3 className="text-xl font-bold text-[var(--aura-heading)]" style={{ transform: "translateZ(20px)" }}>{plan.name}</h3>
        <p className="text-xs text-[var(--aura-body)] mt-1" style={{ transform: "translateZ(15px)" }}>{plan.subtitle}</p>

        <div className="mt-6 mb-8 border-y border-[var(--aura-border)] py-5" style={{ transform: "translateZ(10px)" }}>
          <div className="flex items-baseline gap-1">
            <span ref={priceRef} className="text-3xl sm:text-4xl font-bold text-[var(--aura-heading)] tabular-nums">
              {price === 0 ? "Custom" : `₹${price.toLocaleString()}${period}`}
            </span>
          </div>
        </div>

        <ul className="space-y-3 text-xs text-[var(--aura-body)]" style={{ transform: "translateZ(10px)" }}>
          {plan.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2.5">
              <Check className="h-4 w-4 text-[var(--aura-purple)] shrink-0 mt-0.5" />
              <span className="leading-tight">{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Hover glow for non-popular */}
      {!isPopular && (
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: "radial-gradient(circle at 50% 50%, rgba(93,63,194,0.15), transparent 70%)",
            boxShadow: "0 0 60px rgba(93,63,194,0.1)",
          }}
        />
      )}
    </div>
  );
}

function BillingToggle({ onChange, isYearly }: { onChange: (yearly: boolean) => void; isYearly: boolean }) {
  const toggleRef = useRef<HTMLButtonElement>(null);

  useGSAP(() => {
    if (!toggleRef.current) return;
    gsap.set(toggleRef.current, { x: isYearly ? 28 : 0 });
  }, [isYearly]);

  useEffect(() => {
    if (!toggleRef.current) return;
    gsap.to(toggleRef.current, {
      x: isYearly ? 28 : 0,
      duration: 0.4,
      ease: "elastic.out(1, 0.5)",
    });
  }, [isYearly]);

  return (
    <div className="inline-flex items-center gap-4 bg-white/80 border border-[var(--aura-border)] rounded-full p-1.5 backdrop-blur-sm">
      <span className={`text-sm font-medium transition-colors ${!isYearly ? "text-[var(--aura-heading)]" : "text-[var(--aura-body)]/60"}`}>
        Monthly
      </span>
      <button
        ref={toggleRef}
        type="button"
        onClick={() => onChange(!isYearly)}
        className="relative flex h-7 w-14 items-center rounded-full bg-[var(--aura-purple)] transition-all duration-300"
        aria-label={isYearly ? "Switch to monthly billing" : "Switch to yearly billing"}
      >
        <div className="absolute inset-0 flex items-center px-1">
          <ToggleRight className="h-4 w-4 text-white opacity-0" />
          <ToggleLeft className="h-4 w-4 text-white opacity-100" />
        </div>
        <span className="relative z-10 h-6 w-6 rounded-full bg-white shadow-md" />
      </button>
      <span className={`text-sm font-medium transition-colors ${isYearly ? "text-[var(--aura-heading)]" : "text-[var(--aura-body)]/60"}`}>
        Yearly
        <span className="ml-1.5 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
          <Sparkles className="h-2.5 w-2.5" /> Save 20%
        </span>
      </span>
    </div>
  );
}

export function PricingPreview() {
  const [isYearly, setIsYearly] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".pricing-header > *", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-20 md:py-28 bg-gradient-to-br from-[#F1E9FF] via-[#E5D8FF] to-[#D7C3FF]" id="pricing">
      <LandingDecor variant="warm" />
      <Container className="relative z-10">
        {/* Section Heading */}
        <div className="pricing-header mx-auto max-w-3xl text-center mb-16">
          <span className="inline-flex items-center rounded-full border border-[var(--aura-purple)]/15 bg-white/65 px-3.5 py-1 text-xs font-semibold uppercase tracking-[.14em] text-[var(--aura-purple)] mb-4 backdrop-blur-sm shadow-xs">
            TRANSPARENT PLANS
          </span>
          <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--aura-heading)] text-balance">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-[var(--aura-body)] max-w-2xl mx-auto text-pretty">
            No hidden fees. No commission on bookings. Plans that grow with you.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <BillingToggle onChange={setIsYearly} isYearly={isYearly} />
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid gap-8 lg:grid-cols-3 items-stretch max-w-6xl mx-auto">
          {PLANS.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} index={i} isYearly={isYearly} isPopular={plan.popular} />
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mt-16 overflow-x-auto">
          <table className="w-full text-sm text-[var(--aura-body)]">
            <thead>
              <tr className="border-b border-[var(--aura-border)]">
                <th className="text-left py-3 font-semibold text-[var(--aura-heading)]">Feature</th>
                {PLANS.map((plan) => (
                  <th key={plan.name} className="text-center py-3 font-semibold text-[var(--aura-heading)]">
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { row: "Branches", values: ["1", "5", "Unlimited"] },
                { row: "Appointments", values: ["Unlimited", "Unlimited", "Unlimited"] },
                { row: "Staff Management", values: ["Basic", "Advanced", "Enterprise"] },
                { row: "Inventory", values: ["—", "Live Tracking", "Multi-location"] },
                { row: "Analytics", values: ["Basic", "Advanced", "Executive"] },
                { row: "Support", values: ["Standard", "Priority WhatsApp", "Dedicated Manager"] },
                { row: "Migration & Training", values: ["Free", "Free", "White-glove"] },
              ].map((item, i) => (
                <tr key={item.row} className={`border-b border-[var(--aura-border)]/50 ${i % 2 === 0 ? "bg-white/50" : ""}`}>
                  <td className="py-3 font-medium text-[var(--aura-heading)]">{item.row}</td>
                  {item.values.map((val, j) => (
                    <td key={j} className="text-center py-3">
                      <span className={val === "—" ? "text-[var(--aura-body)]/40" : "text-[var(--aura-heading)]"}>
                        {val}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer & CTA */}
        <div className="mt-12 text-center">
          <p className="text-sm font-medium text-[var(--aura-heading)] mb-6">
            All plans include free migration, training, and WhatsApp support
          </p>
          <Link
            href="/pricing"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[var(--aura-radius-btn)] bg-[var(--aura-purple)] px-8 text-sm font-semibold text-white shadow-[var(--aura-shadow-sm)] transition-all hover:bg-[var(--aura-purple-hover)] hover:-translate-y-0.5"
          >
            View Full Pricing
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>

      <style jsx global>{`
        @keyframes pulse-gentle {
          0%, 100% { box-shadow: 0 8px 24px rgba(93,63,194,0.4); }
          50% { box-shadow: 0 8px 40px rgba(93,63,194,0.6); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-10px, 10px); }
        }
        .animate-pulse-gentle { animation: pulse-gentle 3s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 6s linear infinite; }
        .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
      `}</style>
    </section>
  );
}
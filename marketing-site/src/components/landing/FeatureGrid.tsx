"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  Calendar, CreditCard, Users, UserCheck, Package, Megaphone, TrendingUp, ShieldCheck,
} from "lucide-react";
import { FEATURES } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { FEATURE_OVERVIEW_HI } from "@/lib/translations";

const iconMap: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  calendar: Calendar,
  "credit-card": CreditCard,
  users: Users,
  "user-check": UserCheck,
  package: Package,
  megaphone: Megaphone,
  "trending-up": TrendingUp,
  "shield-check": ShieldCheck,
};

function TiltCard({ feature, index }: { feature: typeof FEATURES[number]; index: number }) {
  const { language } = useLanguage();
  const translated = language === "hi" ? FEATURE_OVERVIEW_HI[index] : undefined;
  const cardRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  const [isHovered, setIsHovered] = useState(false);

  useGSAP(() => {
    if (!cardRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current!, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: index * 0.08,
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, cardRef);
    return () => ctx.revert();
  }, [index]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 8,
      rotateY: (x - 0.5) * 8,
      glowX: x * 100,
      glowY: y * 100,
    });
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        z: 40,
        scale: 1.02,
        boxShadow: `0 32px 80px ${feature.color}25, 0 0 0 1px ${feature.color}40`,
        duration: 0.3,
        ease: "power2.out",
      });
    }
  }, [feature.color]);

  const handleMouseLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
    setIsHovered(false);
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        z: 0,
        scale: 1,
        boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
        duration: 0.5,
        ease: "elastic.out(1, 0.5)",
      });
    }
  }, []);

  const Icon = iconMap[feature.icon] || Calendar;

  return (
    <Link href={feature.href} className="block h-full" style={{ perspective: "1000px" }}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transformStyle: "preserve-3d",
          willChange: "transform, box-shadow",
        }}
        className="relative rounded-2xl border border-[var(--aura-border)] bg-white p-6 sm:p-7 h-full min-h-64 transition-all duration-300 cursor-pointer shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
      >
        {/* Glow overlay */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-500"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(circle 300px at ${tilt.glowX}% ${tilt.glowY}%, ${feature.color}20, transparent 70%)`,
          }}
        />

        {/* Border glow on hover */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none transition-all duration-500"
          style={{
            opacity: isHovered ? 1 : 0,
            boxShadow: `inset 0 0 0 1px ${feature.color}40, 0 0 60px ${feature.color}20`,
          }}
        />

        <div className="relative z-10" style={{ transformStyle: "preserve-3d" }}>
          <div
            ref={iconRef}
            className="w-11 h-11 rounded-full flex items-center justify-center mb-8"
            style={{
              backgroundColor: `${feature.color}15`,
              transform: `translateZ(30px) ${isHovered ? "scale(1.15)" : "scale(1)"}`,
              transition: "transform 0.3s ease",
            }}
          >
            <Icon className="w-6 h-6" style={{ color: feature.color, transform: "translateZ(10px)" }} />
          </div>
          <h3
            ref={titleRef}
            className="font-display text-2xl font-normal text-[var(--aura-heading)] mb-3 transition-all duration-300"
            style={{ transform: "translateZ(20px)", color: isHovered ? feature.color : "var(--aura-heading)" }}
          >
            {translated?.title ?? feature.title}
          </h3>
          <p
            ref={descRef}
            className="max-w-md text-sm text-[var(--aura-body)] leading-relaxed"
            style={{ transform: "translateZ(10px)" }}
          >
            {translated?.description ?? feature.description}
          </p>
        </div>

        {/* Floating decorative element */}
        <div
          className="absolute top-4 right-4 w-24 h-24 rounded-full opacity-0 transition-all duration-500 pointer-events-none"
          style={{
            opacity: isHovered ? 0.15 : 0,
            transform: `translateZ(-20px) scale(${isHovered ? 1 : 0.8})`,
            background: `radial-gradient(circle, ${feature.color}60, transparent)`,
          }}
        />
      </div>
    </Link>
  );
}

export function FeatureGrid() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".feature-editorial-grid > *", {
        y: 40,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-24 md:py-32 bg-white section-divider relative overflow-hidden">
      {/* Background decorative orbs */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden" aria-hidden="true">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="absolute rounded-full blur-3xl opacity-20"
            style={{
              width: "400px",
              height: "400px",
              top: `${i * 20 + 10}%`,
              left: `${i * 25}%`,
              background: `radial-gradient(circle, hsl(${260 + i * 15}, 70%, 60%), transparent)`,
              animation: `float ${6 + i * 2}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      <Container>
        <SectionHeading
          badge={t("features.badge")}
          title={t("features.title")}
          subtitle={t("features.subtitle")}
          align="left"
        />

        <div className="feature-editorial-grid mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 relative z-10">
          {FEATURES.map((feature, index) => (
            <TiltCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>

        <div className="mt-12 text-center relative z-10">
          <Link
            href="/features"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--aura-purple)] hover:text-[var(--aura-purple-hover)] transition-colors"
          >
            {t("features.all")} →
          </Link>
        </div>
      </Container>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(30px, -30px) rotate(3deg); }
          50% { transform: translate(-20px, 20px) rotate(-2deg); }
          75% { transform: translate(10px, 10px) rotate(1deg); }
        }
      `}</style>
    </section>
  );
}
"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Html } from "@react-three/drei";
import * as THREE from "three";
import { CTA_LINKS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { LandingDecor } from "./LandingDecor";
import { MagneticElement } from "@/components/ui/MagneticElement";
import { TextReveal } from "@/components/ui/TextReveal";

gsap.registerPlugin(ScrollTrigger);

function CTABackgroundOrbs() {
  return (
    <>
      <Float speed={0.3} rotationIntensity={0.2} floatIntensity={0.4}>
        <mesh position={[-3, 1, -4]} scale={1.5}>
          <sphereGeometry args={[1.2, 32, 32]} />
          <MeshDistortMaterial
            color="#5D3FC2"
            distort={0.4}
            speed={0.3}
            transparent
            opacity={0.15}
          />
        </mesh>
      </Float>

      <Float speed={0.5} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh position={[3, -1.5, -5]} scale={1}>
          <torusGeometry args={[1, 0.4, 16, 32]} />
          <MeshDistortMaterial
            color="#7B57EA"
            distort={0.5}
            speed={0.5}
            transparent
            opacity={0.12}
          />
        </mesh>
      </Float>

      <Float speed={0.4} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh position={[0, 2, -6]} scale={0.8}>
          <icosahedronGeometry args={[1, 0]} />
          <MeshDistortMaterial
            color="#9B7FE6"
            distort={0.3}
            speed={0.4}
            transparent
            opacity={0.1}
          />
        </mesh>
      </Float>
    </>
  );
}

function CTAThreeScene() {
  return (
    <Canvas
      className="absolute inset-0 -z-10"
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ touchAction: "none" }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 7]} intensity={0.6} />
      <directionalLight position={[-5, -5, -5]} intensity={0.3} />
      <CTABackgroundOrbs />
      <Html
        as="div"
        className="pointer-events-none absolute inset-0"
        style={{ width: "100%", height: "100%" }}
      >
        <div
          className="absolute inset-0 bg-[linear-gradient(135deg,rgba(93,63,194,0.08)_0%,rgba(123,87,234,0.05)_50%,rgba(155,127,230,0.03)_100%)]"
          aria-hidden="true"
        />
      </Html>
    </Canvas>
  );
}

function ParallaxLayer({ children, speed = 0.3 }: { children: React.ReactNode; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      yPercent: -50 * speed,
      ease: "none",
      scrollTrigger: {
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
  }, [speed]);

  return <div ref={ref} className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>{children}</div>;
}

export function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      // Section parallax
      gsap.to(sectionRef.current, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-[#1D1B2F] via-[#1A1230] to-[#0D0A14]">
      {/* Three.js Background */}
      <CTAThreeScene />

      {/* Parallax gradient mesh layers */}
      <ParallaxLayer speed={0.15}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_20%_20%,rgba(93,63,194,0.15)_0%,transparent_50%),radial-gradient(ellipse_60%_40%_at_80%_80%,rgba(123,87,234,0.1)_0%,transparent_50%)]" />
      </ParallaxLayer>

      <ParallaxLayer speed={0.1}>
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle, #5D3FC2 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      </ParallaxLayer>

      <LandingDecor variant="cta" />

      <Container className="relative z-10">
        <div className="relative mx-auto max-w-4xl text-center">
          {/* Floating glow orbs */}
          <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-[var(--aura-purple)]/10 blur-3xl pointer-events-none animate-float-slow" />
          <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-[var(--aura-purple)]/10 blur-3xl pointer-events-none animate-float-slow" style={{ animationDelay: "-3s" }} />

          {/* Badge */}
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-[.14em] text-[#C4B5FD] mb-6 backdrop-blur-sm relative z-10">
            START YOUR TRANSFORMATION
          </span>

          {/* Headline - Clip-path reveal */}
          <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-white text-balance relative z-10">
            <TextReveal
              text="Ready to transform how you run your salon?"
              as="span"
              className="block"
              delay={0.2}
              stagger={0.08}
            />
          </h2>

          {/* Subheadline */}
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-zinc-300 relative z-10">
            Join 2,000+ salons running on Aura. Book a personalized demo and see the difference in 15 minutes.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row relative z-10">
            <MagneticElement strength={0.4} className="block">
              <Link
                href={CTA_LINKS.demo}
                className="btn-glow inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[var(--aura-purple)] px-8 text-base font-bold text-white shadow-[0_14px_42px_rgba(93,63,194,0.35)] transition-all duration-300 hover:bg-[var(--aura-purple-hover)] hover:shadow-[0_20px_50px_rgba(93,63,194,0.5)] hover:-translate-y-1 active:translate-y-0"
              >
                Book a Demo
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
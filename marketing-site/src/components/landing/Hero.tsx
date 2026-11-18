"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowRight, Star, Sparkles, CheckCircle2, TrendingUp, Calendar, UserCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CTA_LINKS } from "@/lib/constants";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { LandingDecor } from "./LandingDecor";
import { TextReveal } from "@/components/ui/TextReveal";
import { MagneticElement } from "@/components/ui/MagneticElement";

gsap.registerPlugin(ScrollTrigger);

function HeroBackground() {
  const { size, viewport } = useThree();
  const time = useRef(0);

  useFrame((_, delta) => {
    time.current += delta * 0.3;
  });

  return (
    <>
      <Float
        speed={0.5}
        rotationIntensity={0.3}
        floatIntensity={0.5}
      >
        <mesh position={[-2, 1.5, -3]} scale={1.2}>
          <sphereGeometry args={[1, 32, 32]} />
          <MeshDistortMaterial
            color="#5D3FC2"
            distort={0.3}
            speed={0.4}
            transparent
            opacity={0.15}
          />
        </mesh>
      </Float>

      <Float
        speed={0.7}
        rotationIntensity={0.5}
        floatIntensity={0.8}
      >
        <mesh position={[3, -1, -4]} scale={0.8}>
          <torusGeometry args={[0.8, 0.3, 16, 32]} />
          <MeshDistortMaterial
            color="#7B57EA"
            distort={0.4}
            speed={0.6}
            transparent
            opacity={0.12}
          />
        </mesh>
      </Float>

      <Float
        speed={0.4}
        rotationIntensity={0.2}
        floatIntensity={0.4}
      >
        <mesh position={[0, -2, -5]} scale={1.5}>
          <icosahedronGeometry args={[1, 0]} />
          <MeshDistortMaterial
            color="#2D176F"
            distort={0.2}
            speed={0.3}
            transparent
            opacity={0.08}
          />
        </mesh>
      </Float>

      <mesh position={[0, 0, -8]} scale={15}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          color="#5D3FC2"
          transparent
          opacity={0.02}
          side={THREE.DoubleSide}
        />
      </mesh>
    </>
  );
}

function HeroThreeScene() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Only mount Three.js WebGL on desktop devices with fine pointer to eliminate mobile CPU main-thread blocking
    if (typeof window !== "undefined" && window.innerWidth >= 1024 && !window.matchMedia("(pointer: coarse)").matches) {
      setMounted(true);
    }
  }, []);

  if (!mounted) return null;

  return (
    <Canvas
      className="absolute inset-0 -z-10 pointer-events-none"
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false, powerPreference: "low-power" }}
      style={{ touchAction: "none" }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 7]} intensity={0.8} />
      <directionalLight position={[-5, -5, -5]} intensity={0.4} />
      <HeroBackground />
    </Canvas>
  );
}

function ScrollIndicator() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      y: 10,
      duration: 1.5,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1,
    });
  }, []);

  return (
    <div
      ref={ref}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--aura-body)]/50 text-xs"
      aria-hidden="true"
    >
      <div className="w-6 h-10 rounded-[9999px] border border-[var(--aura-purple)]/30 flex justify-center pt-2">
        <div className="w-1 h-2 rounded-full bg-[var(--aura-purple)]" />
      </div>
      <span>Scroll</span>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/70 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.96)_0%,rgba(255,255,255,0.58)_18%,transparent_35%),linear-gradient(135deg,#FFFCF8_0%,#F4EDFF_42%,#DED0FF_100%)] pt-0 pb-10 text-[var(--aura-heading)] sm:pt-9 sm:pb-14 md:pt-10 md:pb-16 lg:pt-10 lg:pb-20">
      <HeroThreeScene />
      {/* Ambient gradient glow (moved from Html in Canvas to avoid React root unmount issue) */}
      <div
        className="pointer-events-none absolute -top-44 left-1/2 h-[620px] w-[92%] max-w-6xl -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(111,79,216,0.22),rgba(217,197,255,0.18)_36%,transparent_72%)] blur-3xl -z-10"
        aria-hidden="true"
      />
      <LandingDecor variant="hero" />

      <Container size="wide" className="relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Rating Badges Strip */}
          <div className="-mt-[120px] mb-2 flex flex-wrap items-center justify-center gap-2 sm:mt-0 sm:gap-2.5 sm:mb-4">
            {/* Capterra */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/72 px-3.5 py-1.5 shadow-[0_10px_26px_rgba(82,58,138,0.08)] backdrop-blur-md ring-1 ring-[var(--aura-purple)]/8">
              <span className="font-semibold text-xs text-[var(--aura-heading)]">Capterra</span>
              <div className="flex items-center gap-0.5" aria-label="4.8 out of 5 stars">
                <span className="text-xs font-bold text-amber-600">4.8</span>
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                  ))}
                </div>
              </div>
            </div>

            {/* GetApp */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/72 px-3.5 py-1.5 shadow-[0_10px_26px_rgba(82,58,138,0.08)] backdrop-blur-md ring-1 ring-[var(--aura-purple)]/8">
              <span className="font-semibold text-xs text-[var(--aura-heading)]">GetApp</span>
              <div className="flex items-center gap-0.5" aria-label="4.8 out of 5 stars">
                <span className="text-xs font-bold text-amber-600">4.8</span>
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                  ))}
                </div>
              </div>
            </div>

            {/* Google Reviews */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/72 px-3.5 py-1.5 shadow-[0_10px_26px_rgba(82,58,138,0.08)] backdrop-blur-md ring-1 ring-[var(--aura-purple)]/8">
              <span className="font-semibold text-xs text-[var(--aura-heading)]">Google</span>
              <div className="flex items-center gap-0.5" aria-label="4.9 out of 5 stars">
                <span className="text-xs font-bold text-amber-600">4.9</span>
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="max-w-3xl text-[clamp(1.9rem,6.5vw,2.5rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#1D1B20] sm:text-[clamp(2.2rem,3.8vw,3.4rem)] sm:leading-[1.06]">
            Automate, Manage &amp; Grow Your Salon and Med Spa with Aura
          </h1>

          {/* Subtitle */}
          <p className="mt-3 sm:mt-6 max-w-2xl text-sm sm:text-base leading-relaxed sm:leading-7 text-[var(--aura-body)] md:text-lg md:leading-8">
            Stop juggling, start scaling. Aura&rsquo;s all-in-one salon software automates bookings, GST billing, staff payroll, client CRM and marketing — so you spend less time on admin and more time with your clients.
          </p>

          {/* Action CTAs - MagneticElement */}
          <div className="mt-8 hidden w-full max-w-md flex-col gap-3.5 sm:flex sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
            <MagneticElement strength={0.4} className="block">
              <LiquidButton
                asChild
                size="xl"
                className="h-12 rounded-full bg-[var(--aura-purple)] px-8 text-base font-bold text-white shadow-[0_14px_42px_rgba(93,63,194,0.28)] hover:bg-[var(--aura-purple-hover)] focus-visible:outline-white focus-visible:ring-4 focus-visible:ring-[var(--aura-purple-ring)]"
              >
                <Link href={CTA_LINKS.demo}>
                  Book a Free Demo
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </LiquidButton>
            </MagneticElement>
            <MagneticElement strength={0.3} className="block">
              <Link
                href="/features"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/70 bg-white/66 px-8 text-base font-semibold text-[var(--aura-heading)] shadow-sm ring-1 ring-[var(--aura-purple)]/10 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/82 hover:text-[var(--aura-purple-hover)] active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Explore Features
              </Link>
            </MagneticElement>
          </div>

          {/* Trust Guarantees */}
          <div className="mt-6 hidden flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium text-[var(--aura-body)] sm:flex">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              No credit card required
            </span>
            <span className="h-1 w-1 rounded-full bg-[var(--aura-purple)]/25" aria-hidden="true" />
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              15-min instant setup
            </span>
            <span className="h-1 w-1 rounded-full bg-[var(--aura-purple)]/25" aria-hidden="true" />
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              100% free data migration
            </span>
          </div>

          {/* Interactive Hero Dashboard Frame */}
          <div className="relative mt-6 w-full max-w-5xl sm:mt-12 md:mt-16">
            {/* Soft backdrop glow */}
            <div className="absolute left-1/2 top-1/2 h-[220px] sm:h-[350px] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/20 blur-[60px] sm:blur-[90px] pointer-events-none" />

            {/* Hero Main Card */}
            <div className="relative z-10 overflow-hidden rounded-2xl border border-white/20 bg-[linear-gradient(145deg,rgba(29,18,54,0.96),rgba(38,21,83,0.92)_52%,rgba(18,12,35,0.96))] p-3 text-left shadow-[0_20px_50px_rgba(20,5,40,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl sm:rounded-3xl sm:p-6 md:p-8">
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 sm:gap-4 sm:pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-7 sm:h-10 sm:w-10 items-center justify-center rounded-xl sm:rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 font-bold text-white shadow-md text-xs sm:text-base">
                    A
                  </div>
                  <div>
                    <p className="text-xs sm:text-base font-bold text-white">Aura Salon OS — Live Operations</p>
                    <p className="text-[10px] sm:text-xs text-purple-200/70">Flagship Branch: Indiranagar, Bengaluru</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-emerald-400 animate-pulse" />
                    All 6 Chairs Booked
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-purple-500/20 border border-purple-500/30 px-3 py-1 text-xs font-semibold text-purple-200">
                    <Sparkles className="h-3 w-3 text-amber-300" />
                    AI Assistant Active
                  </span>
                </div>
              </div>

              {/* Grid of live mockup modules */}
              <div className="mt-3 sm:mt-6 flex overflow-x-auto pb-1 sm:pb-2 scrollbar-none snap-x snap-mandatory gap-2 sm:gap-3 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible">
                {/* 1. Quick Booking & Timeslots */}
                <div className="shrink-0 snap-center w-[70vw] sm:w-[280px] md:w-auto rounded-xl sm:rounded-2xl border border-white/10 bg-white/5 p-2.5 sm:p-4 backdrop-blur-md">
                  <div className="flex items-center justify-between text-[11px] sm:text-xs text-purple-200 mb-2 sm:mb-3">
                    <span className="font-semibold text-white flex items-center gap-1.5">
                      <Calendar className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-purple-400" />
                      Select Time Slot
                    </span>
                    <span className="text-[9px] sm:text-[11px] text-emerald-400 font-medium">Auto-assigned</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                    <div className="rounded-lg sm:rounded-xl border border-purple-400/30 bg-purple-500/20 p-1.5 sm:p-2 text-center">
                      <p className="text-[11px] sm:text-xs font-bold text-white">09:30 AM</p>
                      <p className="text-[9px] sm:text-[10px] text-purple-200">Ananya (Hair)</p>
                    </div>
                    <div className="rounded-lg sm:rounded-xl border border-white/10 bg-white/5 p-1.5 sm:p-2 text-center hover:bg-white/10 transition-colors">
                      <p className="text-[11px] sm:text-xs font-bold text-white">10:30 AM</p>
                      <p className="text-[9px] sm:text-[10px] text-white/60">Vikram (Color)</p>
                    </div>
                    <div className="rounded-lg sm:rounded-xl border border-white/10 bg-white/5 p-1.5 sm:p-2 text-center hover:bg-white/10 transition-colors">
                      <p className="text-[11px] sm:text-xs font-bold text-white">11:45 AM</p>
                      <p className="text-[9px] sm:text-[10px] text-white/60">Riya (Facial)</p>
                    </div>
                    <div className="rounded-lg sm:rounded-xl border border-emerald-500/30 bg-emerald-500/15 p-1.5 sm:p-2 text-center">
                      <p className="text-[11px] sm:text-xs font-bold text-emerald-300">01:00 PM</p>
                      <p className="text-[9px] sm:text-[10px] text-emerald-200">Available</p>
                    </div>
                  </div>
                </div>

                {/* 2. Real-time Revenue & Growth */}
                <div className="shrink-0 snap-center w-[70vw] sm:w-[280px] md:w-auto rounded-xl sm:rounded-2xl border border-white/10 bg-white/5 p-2.5 sm:p-4 backdrop-blur-md">
                  <div className="flex items-center justify-between text-xs text-purple-200 mb-2">
                    <span className="font-semibold text-white flex items-center gap-1.5">
                      <TrendingUp className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-emerald-400" />
                      Today&apos;s Revenue
                    </span>
                    <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                      +42% YoY
                    </span>
                  </div>
                  <p className="text-lg sm:text-2xl font-extrabold text-white">₹48,920</p>
                  <p className="text-[9px] sm:text-[11px] text-purple-200/70 mt-0.5">18 bills completed · 100% GST compliant</p>

                  {/* Mini revenue visual bar */}
                  <div className="mt-2 sm:mt-3 flex items-end gap-1 sm:gap-1.5 h-7 sm:h-10 pt-1 sm:pt-2">
                    {[35, 55, 45, 75, 60, 85, 95].map((h, i) => (
                      <div key={i} className="flex-1 bg-white/10 rounded-t-sm relative group overflow-hidden">
                        <div
                          className="bg-gradient-to-t from-purple-500 to-amber-300 rounded-t-sm w-full transition-all duration-500"
                          style={{ height: `${h}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. VIP Client Profile & AI Reminder */}
                <div className="shrink-0 snap-center w-[70vw] sm:w-[280px] md:w-auto rounded-xl sm:rounded-2xl border border-white/10 bg-white/5 p-2.5 sm:p-4 backdrop-blur-md">
                  <div className="flex items-center justify-between text-xs text-purple-200 mb-2">
                    <span className="font-semibold text-white flex items-center gap-1.5">
                      <UserCheck className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-amber-300" />
                      Client Profile
                    </span>
                    <span className="rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                      Platinum VIP
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <div className="h-7 w-7 sm:h-9 sm:w-9 text-[10px] sm:text-xs rounded-full bg-gradient-to-tr from-rose-400 to-purple-500 flex items-center justify-center font-bold text-xs text-white">
                      CW
                    </div>
                    <div>
                      <p className="text-[11px] sm:text-xs font-bold text-white">Carla Watson</p>
                      <p className="text-[9px] sm:text-[11px] text-purple-200/70">Last visit: 14 days ago · Keratin Spa</p>
                    </div>
                  </div>
                  <div className="mt-2 sm:mt-3 rounded-lg sm:rounded-xl bg-purple-900/40 border border-purple-500/20 p-1.5 sm:p-2 text-[10px] sm:text-[11px] text-purple-200">
                    💬 <span className="font-semibold text-white">WhatsApp AI:</span> &ldquo;Birthday special voucher sent! 🎁&rdquo;
                  </div>
                </div>
              </div>

              {/* Bottom Quick Feature Tags */}
              <div className="mt-3 sm:mt-5 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 border-t border-white/10 pt-2.5 sm:pt-4 text-[10px] sm:text-xs text-purple-200/80">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-1">⚡ 3-Click POS Checkout</span>
                  <span className="hidden sm:inline text-white/20">|</span>
                  <span className="flex items-center gap-1">📲 2-Way WhatsApp Booking</span>
                  <span className="hidden sm:inline text-white/20">|</span>
                  <span className="flex items-center gap-1">👥 Automated Stylist Commissions</span>
                </div>
                <Link
                  href="/demo"
                  className="font-bold text-amber-300 hover:text-amber-200 transition-colors inline-flex items-center gap-1 text-xs"
                >
                  See full demo &rarr;
                </Link>
              </div>
            </div>
          </div>

          <ScrollIndicator />
        </div>
      </Container>
    </section>
  );
}
"use client";

import { useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "@/components/ui/Container";

gsap.registerPlugin(ScrollTrigger);

interface StatMetric {
  value: string;
  title: string;
  description: string;
  color: string;
  icon?: React.ReactNode;
}

const metrics: StatMetric[] = [
  { value: "85%", title: "Reduction in No-Shows", description: "With automated WhatsApp reminders", color: "#5D3FC2" },
  { value: "3x", title: "Faster Checkout", description: "GST billing in under 30 seconds", color: "#7B57EA" },
  { value: "40%", title: "More Repeat Visits", description: "Smart rebooking and loyalty programs", color: "#9B7FE6" },
  { value: "4hrs", title: "Saved Daily", description: "Automate operations that drain your time", color: "#C4B5FD" },
];

function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const particlesRef = useRef<Array<{ x: number; y: number; vx: number; vy: number; size: number; opacity: number; color: string }>>([]);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctxRef.current = ctx;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initParticles();
    };

    const initParticles = () => {
      const count = Math.floor((canvas.width * canvas.height) / 15000);
      particlesRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
        color: ["#5D3FC2", "#7B57EA", "#9B7FE6", "#C4B5FD"][Math.floor(Math.random() * 4)],
      }));
    };

    const animate = () => {
      const ctx = ctxRef.current;
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      });

      ctx.globalAlpha = 1;

      // Draw connections
      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const p1 = particlesRef.current[i];
          const p2 = particlesRef.current[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = p1.color;
            ctx.globalAlpha = (1 - dist / 120) * 0.15;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      animationRef.current = requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationRef.current!);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.6 }}
      aria-hidden="true"
    />
  );
}

function FloatingOrb({ x, y, size, color, delay = 0 }: { x: number; y: number; size: number; color: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: `+=${gsap.utils.random(-30, 30)}`,
      y: `+=${gsap.utils.random(-30, 30)}`,
      scale: gsap.utils.random(0.9, 1.1),
      rotation: gsap.utils.random(-180, 180),
      duration: gsap.utils.random(6, 10),
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      delay,
    });
  }, []);

  return (
    <div
      ref={ref}
      className="absolute rounded-full blur-[100px] pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${size}px`,
        height: `${size}px`,
        background: `radial-gradient(circle, ${color}40, transparent 70%)`,
      }}
      aria-hidden="true"
    />
  );
}

function StatCard({ metric, index }: { metric: StatMetric; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const { value, title, description, color } = metric;

  const [displayValue, setDisplayValue] = useState("0");
  const [isVisible, setIsVisible] = useState(false);

  const targetNum = parseFloat(value.replace(/[^\d.]/g, ""));
  const suffix = value.replace(/[\d.]/g, "");
  const isFloat = value.includes(".");

  useGSAP(() => {
    if (!cardRef.current) return;
    const ctx = gsap.context(() => {
      // Card entrance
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
          onEnter: () => setIsVisible(true),
          onLeaveBack: () => setIsVisible(false),
        },
      });

      // Counter animation
      ScrollTrigger.create({
        trigger: cardRef.current,
        start: "top 80%",
        onEnter: () => {
          if (!isVisible) return;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: targetNum,
            duration: 1.5,
            ease: "power3.out",
            onUpdate: () => {
              setDisplayValue((isFloat ? obj.val.toFixed(1) : Math.round(obj.val).toString()) + suffix);
            },
          });
        },
        onLeaveBack: () => {
          setDisplayValue("0" + suffix);
        },
      });
    }, cardRef);
    return () => ctx.revert();
  }, [index, targetNum, suffix, isFloat]);

  return (
    <div
      ref={cardRef}
      className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-white/20 hover:bg-white/8 flex flex-col"
      style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
    >
      <div className="mb-6 relative z-10" style={{ transform: "translateZ(20px)" }}>
        <span
          ref={numberRef}
          className="text-5xl sm:text-6xl font-extrabold tabular-nums tracking-tight text-white drop-shadow-[0_0_30px_rgba(196,181,253,0.5)]"
          style={{ color: color }}
        >
          {displayValue}
        </span>
      </div>
      <h3 className="text-lg font-bold text-white leading-snug relative z-10" style={{ transform: "translateZ(15px)" }}>
        {title}
      </h3>
      <p className="mt-2.5 text-xs leading-relaxed text-white/55 relative z-10" style={{ transform: "translateZ(10px)" }}>
        {description}
      </p>

      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${color}30, transparent 70%)`,
        }}
      />
    </div>
  );
}

import { useState } from "react";

export function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollY = useRef(0);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      // Parallax on section
      gsap.to(sectionRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Header animation
      gsap.from(".stats-header > *", {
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
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden bg-[#1D1B2F] text-white"
    >
      {/* Particle background */}
      <ParticleBackground />

      {/* Floating gradient orbs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <FloatingOrb x={10} y={20} size={300} color="#5D3FC2" delay={0} />
        <FloatingOrb x={85} y={15} size={250} color="#7B57EA" delay={1} />
        <FloatingOrb x={15} y={80} size={200} color="#9B7FE6" delay={2} />
        <FloatingOrb x={90} y={85} size={350} color="#C4B5FD" delay={0.5} />
        <FloatingOrb x={50} y={50} size={400} color="#5D3FC2" delay={3} />
      </div>

      {/* Subtle dot grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "30px 30px" }}
        aria-hidden="true"
      />

      <Container className="relative z-10">
        {/* Section Header */}
        <div className="stats-header mb-16 max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-semibold uppercase tracking-[.14em] text-[#C4B5FD] mb-4 backdrop-blur-sm">
            PROVEN RESULTS
          </span>
          <h2 className="text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white text-balance">
            Real results for real salons
          </h2>
        </div>

        {/* Metric Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <StatCard key={metric.title} metric={metric} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
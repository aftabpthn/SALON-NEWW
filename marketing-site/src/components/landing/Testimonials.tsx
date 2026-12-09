"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";

const REVIEWS = [
  {
    brand: "LEMON SALON",
    author: "Lemon",
    role: "Admin & Operations Head",
    city: "Mumbai",
    rating: 5,
    text: "This software has completely streamlined our salon workflow. Smart scheduling, smooth POS, and easy client history tracking make daily operations effortless. The support team is quick and helpful every time. Truly a game changer for our business.",
  },
  {
    brand: "PURPLE SALON & SPA",
    author: "Shruti",
    role: "Managing Director",
    city: "Delhi NCR",
    rating: 5,
    text: "Our favorite feature is appointment reminder, birthday texts, confirmation emails, thank you for visiting, come back text, client profiles and daily sales report. The after-sales customer support is excellent. We highly recommend the software.",
  },
  {
    brand: "LOOKS SALON",
    author: "Kavita S.",
    role: "Franchise Partner",
    city: "Bangalore",
    rating: 5,
    text: "Managing 4 branches with 35 stylists was a constant spreadsheet mess. Aura's centralized multi-outlet dashboard, instant GST bills, and automated WhatsApp appointment confirmations reduced our front-desk chaos by 80%.",
  },
  {
    brand: "GEETANJALI SALON",
    author: "Vikram Mehta",
    role: "Salon Director",
    city: "Hyderabad",
    rating: 5,
    text: "The inventory and recipe consumption tracking saved us over ₹75,000 in hair color pilferage in our first quarter alone. Staff love the real-time commission calculator on their phones!",
  },
  {
    brand: "URBAN GLAM",
    author: "Priya Sharma",
    role: "Owner",
    city: "Pune",
    rating: 5,
    text: "Aura's AI-powered rebooking suggestions increased our repeat rate by 35%. The WhatsApp marketing automation brings back dormant clients like magic. Best investment for our chain.",
  },
  {
    brand: "BELLA VISTA SPA",
    author: "Rohit Kapoor",
    role: "General Manager",
    city: "Chennai",
    rating: 5,
    text: "From staff scheduling to inventory alerts — everything runs on autopilot now. The multi-branch analytics dashboard gives us a bird's eye view across all 6 locations. Incredible ROI.",
  },
];

interface TestimonialCardProps {
  review: typeof REVIEWS[0];
  index: number;
  isActive: boolean;
  isPrev: boolean;
  isNext: boolean;
}

function TestimonialCard({ review, index, isActive, isPrev, isNext }: TestimonialCardProps) {
  const z = isActive ? 0 : isPrev || isNext ? -100 : -200;
  const scale = isActive ? 1 : isPrev || isNext ? 0.9 : 0.8;
  const opacity = isActive ? 1 : isPrev || isNext ? 0.7 : 0.4;
  const blur = isActive ? 0 : isPrev || isNext ? 4 : 8;
  const rotateY = isPrev ? -15 : isNext ? 15 : 0;

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-[var(--aura-border)] bg-[#FCFBF8] p-6 sm:p-8 md:p-9 max-w-4xl mx-auto shadow-[0_12px_40px_rgba(0,0,0,0.04)] transition-all duration-500"
      style={{
        transform: `perspective(1000px) translate3d(0, 0, ${z}px) rotateY(${rotateY}deg) scale(${scale})`,
        opacity,
        filter: blur > 0 ? `blur(${blur}px)` : "none",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Top Bar with Brand and Stars */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--aura-border)] pb-6">
        <div className="flex items-center gap-3">
          <span className="font-extrabold text-base sm:text-lg tracking-wide text-[var(--aura-heading)] uppercase">
            {review.brand}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
            <CheckCircle2 className="h-3 w-3" /> Verified Client
          </span>
        </div>

        {/* Star Rating */}
        <div className="flex gap-1" role="img" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
          ))}
        </div>
      </div>

      {/* Testimonial Quote */}
      <div className="mt-5 relative">
        <Quote className="h-10 w-10 text-[var(--aura-purple)]/15 absolute -left-2 -top-4 pointer-events-none" />
        <p className="relative z-10 text-sm sm:text-base md:text-lg font-medium leading-relaxed text-[var(--aura-heading)] italic">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      {/* Author Footer */}
      <div className="mt-5 flex items-center justify-between border-t border-[var(--aura-border)] pt-4">
        <div>
          <p className="text-base font-bold text-[var(--aura-heading)]">{review.author}</p>
          <p className="text-xs text-[var(--aura-body)]">{review.role} · {review.city}</p>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef<{ x: number; idx: number } | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const total = REVIEWS.length;

  const prev = useCallback(() => {
    setCurrentIdx((curr) => (curr === 0 ? total - 1 : curr - 1));
  }, [total]);

  const next = useCallback(() => {
    setCurrentIdx((curr) => (curr === total - 1 ? 0 : curr + 1));
  }, [total]);

  const goTo = useCallback((idx: number) => {
    setCurrentIdx(idx);
  }, []);

  // Autoplay
  useEffect(() => {
    autoplayRef.current = setInterval(() => {
      if (!isDragging) next();
    }, 5000);
    return () => { if (autoplayRef.current) clearInterval(autoplayRef.current); };
  }, [next, isDragging]);

  // Drag handlers
  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX, idx: currentIdx };
    e.preventDefault();
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !dragStart.current) return;
    const delta = e.clientX - dragStart.current.x;
    setDragOffset(delta);
  };

  const onMouseUp = () => {
    if (!isDragging || !dragStart.current) return;
    const delta = dragOffset;
    const threshold = 80;

    if (delta > threshold) {
      setCurrentIdx((dragStart.current.idx === 0 ? total - 1 : dragStart.current.idx - 1));
    } else if (delta < -threshold) {
      setCurrentIdx((dragStart.current.idx === total - 1 ? 0 : dragStart.current.idx + 1));
    }

    setIsDragging(false);
    dragStart.current = null;
    setDragOffset(0);
  };

  const review = REVIEWS[currentIdx];
  const prevIdx = currentIdx === 0 ? total - 1 : currentIdx - 1;
  const nextIdx = currentIdx === total - 1 ? 0 : currentIdx + 1;

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          containerRef.current?.classList.add("opacity-100", "translate-y-0");
          containerRef.current?.classList.remove("opacity-0", "translate-y-12");
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative bg-white py-12 md:py-16 overflow-hidden border-t border-[var(--aura-border)]">
      {/* Background gradient shift per testimonial */}
      <div
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          background: `linear-gradient(135deg, ${REVIEWS[currentIdx].brand === "LEMON SALON" ? "#5D3FC2" : REVIEWS[currentIdx].brand === "PURPLE SALON & SPA" ? "#7B57EA" : REVIEWS[currentIdx].brand === "LOOKS SALON" ? "#9B7FE6" : "#C4B5FD"}15, transparent)`,
          transition: "background 0.5s ease",
        }}
        aria-hidden="true"
      />

      <Container className="relative z-10">
        {/* Header with Navigation Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-6">
          <div>
            <p className="font-serif italic text-base md:text-lg text-[var(--aura-purple)] font-medium mb-2">
              Reviews
            </p>
            <h2 className="text-[clamp(2.2rem,4.5vw,3.4rem)] font-extrabold tracking-[-0.04em] text-[var(--aura-heading)] leading-tight">
              Client Testimonials
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--aura-border)] bg-white text-[var(--aura-heading)] shadow-xs transition-all hover:bg-[var(--aura-lavender)] hover:text-[var(--aura-purple)] hover:border-[var(--aura-purple)]/30 active:scale-95"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--aura-border)] bg-white text-[var(--aura-heading)] shadow-xs transition-all hover:bg-[var(--aura-lavender)] hover:text-[var(--aura-purple)] hover:border-[var(--aura-purple)]/30 active:scale-95"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* 3D Carousel */}
        <div className="relative" style={{ perspective: "1200px" }}>
          {/* Track with 3D transform */}
          <div
            ref={trackRef}
            className="relative"
            style={{
              transformStyle: "preserve-3d",
              transform: `translateX(${dragOffset * 0.3}px)`,
              transition: isDragging ? "none" : "transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            onTouchStart={(e) => {
              const touch = e.touches[0];
              if (touch) {
                setIsDragging(true);
                dragStart.current = { x: touch.clientX, idx: currentIdx };
              }
            }}
            onTouchMove={(e) => {
              const touch = e.touches[0];
              if (touch && isDragging && dragStart.current) {
                setDragOffset(touch.clientX - dragStart.current.x);
              }
            }}
            onTouchEnd={onMouseUp}
          >
            {/* Previous card */}
            <TestimonialCard
              review={REVIEWS[prevIdx]}
              index={prevIdx}
              isActive={false}
              isPrev={true}
              isNext={false}
            />

            {/* Active card */}
            <TestimonialCard
              review={review}
              index={currentIdx}
              isActive={true}
              isPrev={false}
              isNext={false}
            />

            {/* Next card */}
            <TestimonialCard
              review={REVIEWS[nextIdx]}
              index={nextIdx}
              isActive={false}
              isPrev={false}
              isNext={true}
            />
          </div>

          {/* Dots Pagination */}
          <div className="mt-8 flex justify-center gap-2">
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                className={`flex min-h-6 min-w-6 items-center justify-center rounded-full transition-all ${
                  currentIdx === i ? "bg-[var(--aura-purple)]" : "bg-transparent hover:bg-[var(--aura-purple)]/10"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              >
                <span className={`block h-2 rounded-full ${currentIdx === i ? "w-8 bg-white" : "w-2 bg-zinc-300"}`} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
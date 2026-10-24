"use client";

import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, Volume2, VolumeX, Maximize2, Minimize2, ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";

gsap.registerPlugin(ScrollTrigger);

export function VideoDemo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useGSAP(() => {
    if (!containerRef.current) return;
    gsap.from(containerRef.current, {
      y: 60,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = async () => {
    if (videoRef.current) {
      if (!isFullscreen) {
        try {
          await videoRef.current.requestFullscreen();
          setIsFullscreen(true);
        } catch (e) {
          console.warn("Fullscreen failed:", e);
        }
      } else {
        try {
          await document.exitFullscreen();
          setIsFullscreen(false);
        } catch (e) {
          console.warn("Exit fullscreen failed:", e);
        }
      }
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => setShowControls(false), 3000);
  };

  const handleVideoEnd = () => {
    setIsPlaying(false);
    if (videoRef.current) videoRef.current.currentTime = 0;
  };

  useEffect(() => {
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative bg-[#0D0A14] py-20 md:py-28 lg:py-32 overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setShowControls(false)}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D0A14] via-[#1A1230] to-[#0D0A14]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(93,63,194,0.15)_0%,transparent_70%)]" />

      <Container className="relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <p className="font-serif italic text-base md:text-lg text-[var(--aura-purple)] font-medium mb-3">
            Product Walkthrough
          </p>
          <h2 className="text-[clamp(2.2rem,4.5vw,3.4rem)] font-extrabold tracking-[-0.04em] !text-white leading-tight">
            See Aura in Action
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-zinc-400">
            Watch how Aura streamlines your salon operations — from booking to billing,
            inventory to insights — in one seamless flow.
          </p>
        </div>

        <div className="mx-auto max-w-5xl">
          <div className="relative group">
            <div className="rounded-t-2xl bg-zinc-900/80 border border-zinc-700/50 backdrop-blur-xl p-3">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <div className="flex-1 px-3 py-1.5 bg-zinc-800 rounded-md text-xs text-zinc-400 font-mono truncate">
                  app.aura.salon / dashboard
                </div>
                <div className="flex items-center gap-2 text-zinc-500">
                  <button className="p-1 hover:text-zinc-300 transition-colors" aria-label="Minimize">
                    <Minimize2 className="h-4 w-4" />
                  </button>
                  <button className="p-1 hover:text-zinc-300 transition-colors" aria-label="Maximize">
                    <Maximize2 className="h-4 w-4" />
                  </button>
                  <button className="p-1 hover:text-zinc-300 transition-colors" aria-label="Close">
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="relative rounded-b-2xl overflow-hidden bg-black border border-zinc-700/50 border-t-0">
              <video
                ref={videoRef}
                className="w-full h-auto block"
                poster="/demo-poster.jpg"
                playsInline
                muted
                loop
                onEnded={handleVideoEnd}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onError={(e) => {
                  console.warn("Video load error:", e);
                }}
              >
                <source src="/demo-video.mp4" type="video/mp4" />
                <div className="absolute inset-0 flex items-center justify-center bg-zinc-900 text-zinc-400 p-8 text-center">
                  <p>Demo video not available</p>
                  <p className="text-sm mt-2">Add /public/demo-video.mp4 to enable</p>
                </div>
              </video>

              {!isPlaying && (
                <button
                  onClick={togglePlay}
                  className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm transition-opacity hover:bg-black/50 z-10"
                  aria-label="Play demo"
                >
                  <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center shadow-2xl hover:scale-105 transition-transform">
                    <Play className="h-8 w-8 text-[var(--aura-purple)] ml-1" />
                  </div>
                </button>
              )}

              {showControls && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={togglePlay}
                        className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
                        aria-label={isPlaying ? "Pause" : "Play"}
                      >
                        {isPlaying ? (
                          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
                        ) : (
                          <Play className="h-5 w-5 ml-0.5" />
                        )}
                      </button>
                      <button
                        onClick={toggleMute}
                        className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
                        aria-label={isMuted ? "Unmute" : "Mute"}
                      >
                        {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-zinc-400 font-mono">
                        {videoRef.current
                          ? `${Math.floor(videoRef.current.currentTime / 60)}:${String(Math.floor(videoRef.current.currentTime) % 60).padStart(2, "0")} / ${Math.floor(videoRef.current.duration / 60)}:${String(Math.floor(videoRef.current.duration) % 60).padStart(2, "0")}`
                          : "0:00 / 0:00"}
                      </span>
                      <button
                        onClick={toggleFullscreen}
                        className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
                        aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
                      >
                        {isFullscreen ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>
                  <div className="mt-2 h-1 bg-zinc-700 rounded-full overflow-hidden cursor-pointer relative">
                    <div
                      className="h-full bg-[var(--aura-purple)] transition-all duration-100"
                      style={{ width: videoRef.current ? `${(videoRef.current.currentTime / videoRef.current.duration) * 100}%` : "0%" }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-zinc-400 text-sm md:text-base">
              Real Aura dashboard — no mockups, no staged data. See live bookings, revenue,
              inventory alerts, and AI-powered client insights in one view.
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: "📅", title: "Smart Booking", desc: "AI-powered scheduling" },
            { icon: "💳", title: "GST Billing", desc: "3-click POS checkout" },
            { icon: "📦", title: "Inventory", desc: "Recipe-based tracking" },
            { icon: "🤖", title: "AI Assistant", desc: "WhatsApp automation" },
          ].map((item, i) => (
            <div
              key={i}
              className="group relative p-6 rounded-2xl bg-zinc-900/50 border border-zinc-700/50 hover:border-[var(--aura-purple)]/50 transition-all"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-bold text-white mb-1">{item.title}</h3>
              <p className="text-zinc-400 text-sm">{item.desc}</p>
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[var(--aura-purple)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Navbar = dynamic(() => import("@/components/layout/Navbar").then((mod) => mod.Navbar), { ssr: false });

export function NavbarDeferredLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let triggered = false;
    const load = () => {
      if (triggered) return;
      triggered = true;
      setReady(true);
    };

    const timer = setTimeout(load, 5000);
    window.addEventListener("pointerdown", load, { once: true, passive: true });
    window.addEventListener("touchstart", load, { once: true, passive: true });
    window.addEventListener("scroll", load, { once: true, passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointerdown", load);
      window.removeEventListener("touchstart", load);
      window.removeEventListener("scroll", load);
    };
  }, []);

  return ready ? (
    <>
      <style>{`.static-nav-fallback{display:none}`}</style>
      <Navbar />
    </>
  ) : null;
}

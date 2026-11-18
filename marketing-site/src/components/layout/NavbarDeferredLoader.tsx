"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Navbar = dynamic(() => import("@/components/layout/Navbar").then((mod) => mod.Navbar), { ssr: false });

export function NavbarDeferredLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const load = () => setReady(true);

    const win = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const handle = win.requestIdleCallback(load, { timeout: 1500 });
      return () => win.cancelIdleCallback?.(handle);
    }

    const timer = setTimeout(load, 1200);
    window.addEventListener("pointerdown", load, { once: true, passive: true });
    window.addEventListener("scroll", load, { once: true, passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointerdown", load);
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

import Link from "next/link";
import { CTA_LINKS } from "@/lib/constants";

export function StaticNavbar() {
  return (
    <header className="static-nav-fallback fixed inset-x-0 top-0 z-[9996]">
      <div className="nav-zigzag-edge" aria-hidden="true" />
      <nav className="relative z-10 mx-auto flex h-32 max-w-[82rem] items-center justify-between px-4 sm:px-6 lg:px-10" aria-label="Primary navigation">
        <Link href="/" className="group flex shrink-0 h-full items-center self-center rounded-xl">
          <img
            src="/logo.png"
            alt="Aura Salon POS"
            className="my-auto h-12 sm:h-14 lg:h-16 w-auto max-h-[80%] object-contain transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none filter contrast-110 drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
            aria-hidden="true"
          />
        </Link>

        <div className="hidden items-center gap-4 lg:flex">
          <Link href="/" className="rounded-lg px-3 py-2 text-[13.5px] font-bold text-white/74 transition-colors hover:bg-white/10 hover:text-white">Home</Link>
          <Link href="/solutions" className="rounded-lg px-3 py-2 text-[13.5px] font-bold text-white/74 transition-colors hover:bg-white/10 hover:text-white">Solutions</Link>
          <Link href="/features" className="rounded-lg px-3 py-2 text-[13.5px] font-bold text-white/74 transition-colors hover:bg-white/10 hover:text-white">Features</Link>
          <Link href="/pricing" className="rounded-lg px-3 py-2 text-[13.5px] font-bold text-white/74 transition-colors hover:bg-white/10 hover:text-white">Pricing</Link>
          <Link href={CTA_LINKS.demo} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#2D176F] shadow-[0_14px_34px_rgba(0,0,0,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(0,0,0,0.24)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            Book demo
          </Link>
        </div>

        <Link
          href={CTA_LINKS.demo}
          className="inline-flex min-h-11 items-center rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-[#2D176F] shadow-sm transition-colors hover:bg-[#F5F0FF] lg:hidden"
        >
          Demo
        </Link>
      </nav>
    </header>
  );
}

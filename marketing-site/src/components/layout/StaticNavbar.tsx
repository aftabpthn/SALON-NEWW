import Link from "next/link";
import { CTA_LINKS } from "@/lib/constants";
import { AuraLogo } from "@/components/ui/AuraLogo";

export function StaticNavbar() {
  return (
    <header className="static-nav-fallback relative lg:fixed inset-x-0 top-0 z-[9996]">
      <div className="nav-zigzag-edge" aria-hidden="true" />
      <nav className="relative z-10 mx-auto flex h-20 max-w-[86rem] lg:h-24 xl:h-28 items-center justify-between px-4 sm:px-6 lg:px-10" aria-label="Primary navigation">
        <Link href="/" className="group flex shrink-0 h-full items-center self-center rounded-xl" aria-label="Aura Salon OS Home">
          <AuraLogo
            alt="Aura Salon POS"
            width={160}
            height={56}
            className="my-auto h-12 sm:h-14 lg:h-16 max-h-[80%] transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none"
            imgClassName="filter contrast-110 drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
          />
        </Link>

        <div className="hidden items-center gap-3 xl:gap-4 lg:flex">
          <Link href="/" className="rounded-lg px-2.5 py-1.5 text-[13.5px] font-bold text-white transition-colors hover:bg-white/12">Home</Link>
          <Link href="/solutions" className="rounded-lg px-2.5 py-1.5 text-[13.5px] font-bold text-white transition-colors hover:bg-white/12">Solutions</Link>
          <Link href="/features" className="rounded-lg px-2.5 py-1.5 text-[13.5px] font-bold text-white transition-colors hover:bg-white/12">Features</Link>
          <Link href="/compare" className="rounded-lg px-2.5 py-1.5 text-[13.5px] font-bold text-white transition-colors hover:bg-white/12">Why Aura</Link>
          <Link href="/pricing" className="rounded-lg px-2.5 py-1.5 text-[13.5px] font-bold text-white transition-colors hover:bg-white/12">Pricing</Link>
          <Link href="/resources" className="rounded-lg px-2.5 py-1.5 text-[13.5px] font-bold text-white transition-colors hover:bg-white/12">Resources</Link>
          <a href={CTA_LINKS.login} className="flex h-9 items-center rounded-full border border-white/20 bg-white/10 px-3.5 text-[13px] font-bold text-white transition-colors hover:bg-white/20">
            Log in
          </a>
          <Link href={CTA_LINKS.trial} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#2D176F] shadow-[0_14px_34px_rgba(0,0,0,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(0,0,0,0.24)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            Start Free Trial
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={CTA_LINKS.login}
            className="flex min-h-10 items-center rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-white/20"
          >
            Log in
          </a>
          <Link
            href={CTA_LINKS.trial}
            className="inline-flex min-h-10 items-center rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#2D176F] shadow-sm transition-colors hover:bg-[#F5F0FF]"
          >
            Free Trial
          </Link>
        </div>
      </nav>
    </header>
  );
}

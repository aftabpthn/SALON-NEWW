"use client";

/* ─────────────────────────────────────────────────────────────────────────────
   Floating social rail — one uniform stack: Instagram · Facebook · LinkedIn ·
   WhatsApp. Every pill uses the same size, radius, shadow and layout; only the
   brand colour differs. Sized as a fixed-width pill so labels never change the
   block width, and the whole rail is right-aligned to the viewport edge.
   ───────────────────────────────────────────────────────────────────────────── */

export type SocialId = "instagram" | "facebook" | "linkedin" | "whatsapp";

export type SocialLink = {
  id: SocialId;
  label: string;
  href: string;
};

const GLYPHS: Record<SocialId, React.ReactNode> = {
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" className="h-[18px] w-[18px]" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
      <path d="M13.6 21.5v-8.2h2.76l.42-3.2H13.6V7.93c0-.93.26-1.56 1.6-1.56h1.7V3.48A22.8 22.8 0 0 0 14.4 3.38c-2.44 0-4.1 1.49-4.1 4.22v2.35H7.44v3.2h2.86v8.35h3.3Z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
      <path d="M6.94 8.5H3.8V20h3.14V8.5ZM5.37 3.2a1.82 1.82 0 1 0 0 3.64 1.82 1.82 0 0 0 0-3.64ZM20.2 13.4c0-3.32-1.77-4.86-4.13-4.86-1.9 0-2.76 1.05-3.23 1.78V8.5H9.7V20h3.14v-6.05c0-1.6.3-3.15 2.29-3.15 1.96 0 1.99 1.84 1.99 3.25V20h3.14l.94-6.6Z" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  ),
};

const BRAND: Record<SocialId, string> = {
  instagram: "bg-[#E1306C]",
  facebook: "bg-[#1877F2]",
  linkedin: "bg-[#0A66C2]",
  whatsapp: "bg-[#25D366]",
};

/* One pill spec for every entry — compact round icon on mobile and <1536px desktops so it never overlaps page content, expanding to full labeled pill on 2xl+ */
const PILL =
  "flex h-10 w-10 2xl:w-full items-center justify-center 2xl:justify-start gap-2.5 rounded-full p-0 2xl:px-3.5 text-[13px] font-semibold leading-none text-white shadow-[0_6px_18px_rgba(15,23,42,0.16)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export function FloatingSocials({ socials }: { socials: SocialLink[] }) {
  return (
    /* 2xl:w-max: compact icon-only stack below 1536px, full labeled stack on wide 2xl+ screens */
    <ul className="flex w-auto 2xl:w-max flex-col gap-1.5 items-end">
      {socials.map((social) => {
        const inner = (
          <>
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/20 [&>svg]:h-3.5 [&>svg]:w-3.5">
              {GLYPHS[social.id]}
            </span>
            <span className="hidden 2xl:inline leading-none">{social.label}</span>
          </>
        );

        return (
          <li key={social.id} className="w-auto 2xl:w-full flex justify-end">
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${PILL} ${BRAND[social.id]} focus-visible:ring-white`}
              aria-label={social.label}
            >
              {inner}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

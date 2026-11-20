"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronRight, Sparkles, X } from "lucide-react";
import { AuraLogo } from "@/components/ui/AuraLogo";
import { GoogleTranslate } from "@/components/ui/GoogleTranslate";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

export type NavItemWithChildren = {
  label: string;
  labelKey: string;
  href?: string;
  children?: Array<{
    label: string;
    labelKey: string;
    href: string;
    description?: string;
  }>;
};

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  items: NavItemWithChildren[];
  ctaLinks: { login: string; trial: string; demo: string };
  pathname: string;
}

function isRouteActive(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export function MobileMenu({ open, onClose, items, ctaLinks, pathname }: MobileMenuProps) {
  const { t } = useLanguage();
  const panelRef = useRef<HTMLDivElement>(null);
  const firstFocusable = useRef<HTMLAnchorElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  // Accordion state: open only one group at a time or none
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const toggleGroup = (label: string) => {
    setOpenGroup((prev) => (prev === label ? null : label));
  };

  /* Focus trap */
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
      return;
    }
    if (e.key !== "Tab" || !panelRef.current) return;

    const focusables = panelRef.current.querySelectorAll<HTMLElement>(
      'a[href], button, select, [tabindex]:not([tabindex="-1"])'
    );
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }, [onClose]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (open) {
      previousFocus.current = document.activeElement as HTMLElement;
      timer = setTimeout(() => firstFocusable.current?.focus(), 0);
      document.addEventListener("keydown", handleKeyDown);
    } else {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus.current?.focus();
    }
    return () => {
      if (timer) clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, handleKeyDown]);

  if (!open) return null;

  return (
    <div
      id="mobile-navigation"
      className="fixed inset-0 z-[9996] lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label={t("a11y.navigationMenu")}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div
        ref={panelRef}
        className="absolute bottom-0 right-0 top-0 w-full max-w-[21rem] bg-white shadow-2xl border-l border-purple-100 flex flex-col justify-between"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100 bg-[#FAF8FC]">
          <div className="flex items-center gap-2">
            <AuraLogo
              alt="Aura Salon POS"
              width={96}
              height={32}
              className="h-8"
            />
          </div>
          <div className="flex items-center gap-2">
            <GoogleTranslate id="google_translate_mobile" tone="light" />
            <button
              type="button"
              onClick={onClose}
              className="grid h-8 w-8 place-items-center rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200"
              aria-label="Close menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Navigation Groups */}
        <div className="flex-1 overflow-y-auto px-3 py-2.5">
          <nav className="flex flex-col gap-1" aria-label={t("a11y.navigation")}>
            {items.map((item, idx) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isGroupOpen = openGroup === item.label;

              if (!hasChildren && item.href) {
                const active = isRouteActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    ref={idx === 0 ? firstFocusable : undefined}
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold transition-colors",
                      active
                        ? "bg-purple-50 text-[var(--aura-purple)]"
                        : "text-gray-800 hover:bg-gray-50"
                    )}
                  >
                    <span>{t(item.labelKey, item.label)}</span>
                    <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
                  </Link>
                );
              }

              return (
                <div key={item.label} className="rounded-xl overflow-hidden border border-gray-100/80 bg-white">
                  {/* Main Category Header */}
                  <button
                    type="button"
                    onClick={() => toggleGroup(item.label)}
                    aria-expanded={isGroupOpen}
                    className={cn(
                      "w-full flex items-center justify-between px-3 py-2.5 text-left text-xs font-bold transition-colors",
                      isGroupOpen ? "bg-purple-50/70 text-[var(--aura-purple)]" : "text-gray-800 hover:bg-gray-50"
                    )}
                  >
                    <span>{t(item.labelKey, item.label)}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 text-gray-400 transition-transform duration-200",
                        isGroupOpen ? "rotate-180 text-[var(--aura-purple)]" : ""
                      )}
                    />
                  </button>

                  {/* Submenu Children Dropdown */}
                  {isGroupOpen && item.children && (
                    <div className="bg-[#FCFBFD] border-t border-purple-50 px-2 py-1.5 space-y-0.5">
                      {item.children.map((child) => {
                        const childActive = isRouteActive(pathname, child.href);
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={onClose}
                            className={cn(
                              "flex items-center justify-between rounded-lg px-2.5 py-2 text-[11px] font-medium transition-colors",
                              childActive
                                ? "bg-purple-100/70 text-[var(--aura-purple)] font-bold"
                                : "text-gray-600 hover:bg-white hover:text-gray-900"
                            )}
                          >
                            <span className="truncate pr-1">{t(child.labelKey, child.label)}</span>
                            <ChevronRight className="h-3 w-3 text-gray-400 shrink-0" />
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Bottom CTA Area */}
        <div className="p-3 border-t border-gray-100 bg-white space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <a
              href={ctaLinks.login}
              onClick={onClose}
              className="flex h-10 items-center justify-center rounded-xl border border-purple-200 bg-purple-50 text-xs font-bold text-[var(--aura-purple)] shadow-2xs active:scale-95 transition-all"
            >
              {t("navigation.login")}
            </a>
            <Link
              href={ctaLinks.demo}
              onClick={onClose}
              className="flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[var(--aura-purple)] text-xs font-bold text-white shadow-2xs active:scale-95 transition-all"
            >
              {t("navigation.demo")}
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

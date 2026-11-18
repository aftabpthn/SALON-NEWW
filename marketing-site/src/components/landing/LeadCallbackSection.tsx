"use client";

import { useState } from "react";
import { PhoneCall, CheckCircle2, Send } from "lucide-react";
import { Container } from "@/components/ui/Container";

export function LeadCallbackSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    city: "",
    mobileNo: "",
    businessName: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const waText = [
      "👋 *New Call Back Request — Aura Salon CRM*",
      "",
      `👤 *Name:* ${formData.fullName}`,
      `📱 *Mobile:* ${formData.mobileNo}`,
      `✉️ *Email:* ${formData.email || "Not provided"}`,
      `🏢 *Salon / Business:* ${formData.businessName || "Not provided"}`,
      `📍 *City:* ${formData.city || "Not provided"}`,
    ].join("\n");

    const waLink = `https://wa.me/917208283341?text=${encodeURIComponent(waText)}`;
    setWhatsappUrl(waLink);

    fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.fullName,
        email: formData.email || "callback@aurashinecrm.com",
        phone: formData.mobileNo,
        salonName: formData.businessName,
        message: `Quick Call Back Request for ${formData.city || "Salon"}`,
      }),
    }).catch(() => null);

    if (typeof window !== "undefined") {
      try {
        window.open(waLink, "_blank", "noopener,noreferrer");
      } catch {}
    }

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 400);
  };

  return (
    <section className="relative bg-[#FCFBF8] py-20 md:py-28 overflow-hidden border-t border-[var(--aura-border)]">
      <Container className="relative z-10">
        
        <div className="mx-auto max-w-4xl rounded-3xl border border-[var(--aura-border)] bg-white p-8 sm:p-12 md:p-14 shadow-[0_20px_60px_rgba(0,0,0,0.04)]">
          
          <div className="mx-auto max-w-2xl text-center mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--aura-lavender)] px-3.5 py-1 text-xs font-bold text-[var(--aura-purple)] mb-3">
              <PhoneCall className="h-3.5 w-3.5" /> Instant Salon Consultation
            </span>
            <h2 className="text-[clamp(2rem,4.2vw,3.2rem)] font-extrabold tracking-[-0.03em] text-[var(--aura-heading)] leading-tight">
              Arrange A Quick Call Back
            </h2>
            <p className="mt-2 text-base font-semibold text-[var(--aura-purple)]">
              No spam, No pressure, Only Solutions Made for YOU!!
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[var(--aura-body)]">
              Talk directly with an experienced salon operations specialist who understands your city and business scale.
            </p>
          </div>

          {submitted ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-3">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-emerald-900">Request Received!</h3>
              <p className="mt-2 text-sm text-emerald-700 max-w-md mx-auto mb-6">
                Thank you, {formData.fullName}. Our salon specialist will call you at {formData.mobileNo} within 15 minutes.
              </p>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#25D366]/25 transition-all duration-300 hover:scale-[1.02] hover:bg-[#20ba59]"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  <span>Connect on WhatsApp (+91 7208283341)</span>
                </a>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="lead-full-name" className="block text-xs font-bold text-[var(--aura-heading)] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="lead-full-name"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Ramesh Sharma"
                    className="w-full rounded-xl border border-[var(--aura-border)] bg-[#FCFBF8] px-4 py-3 text-sm font-medium text-[var(--aura-heading)] outline-none focus:border-[var(--aura-purple)] focus:bg-white focus:ring-4 focus:ring-[var(--aura-purple)]/10"
                  />
                </div>

                <div>
                  <label htmlFor="lead-email" className="block text-xs font-bold text-[var(--aura-heading)] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. ramesh@glowsalon.com"
                    className="w-full rounded-xl border border-[var(--aura-border)] bg-[#FCFBF8] px-4 py-3 text-sm font-medium text-[var(--aura-heading)] outline-none focus:border-[var(--aura-purple)] focus:bg-white focus:ring-4 focus:ring-[var(--aura-purple)]/10"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="lead-city" className="block text-xs font-bold text-[var(--aura-heading)] mb-1.5">
                    City *
                  </label>
                  <input
                    id="lead-city"
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Mumbai, Bengaluru"
                    className="w-full rounded-xl border border-[var(--aura-border)] bg-[#FCFBF8] px-4 py-3 text-sm font-medium text-[var(--aura-heading)] outline-none focus:border-[var(--aura-purple)] focus:bg-white focus:ring-4 focus:ring-[var(--aura-purple)]/10"
                  />
                </div>

                <div>
                  <label htmlFor="lead-mobile" className="block text-xs font-bold text-[var(--aura-heading)] mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    id="lead-mobile"
                    type="tel"
                    required
                    value={formData.mobileNo}
                    onChange={(e) => setFormData({ ...formData, mobileNo: e.target.value })}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full rounded-xl border border-[var(--aura-border)] bg-[#FCFBF8] px-4 py-3 text-sm font-medium text-[var(--aura-heading)] outline-none focus:border-[var(--aura-purple)] focus:bg-white focus:ring-4 focus:ring-[var(--aura-purple)]/10"
                  />
                </div>

                <div>
                  <label htmlFor="lead-business-name" className="block text-xs font-bold text-[var(--aura-heading)] mb-1.5">
                    Business / Salon Name *
                  </label>
                  <input
                    id="lead-business-name"
                    type="text"
                    required
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    placeholder="e.g. Glow Studio &amp; Spa"
                    className="w-full rounded-xl border border-[var(--aura-border)] bg-[#FCFBF8] px-4 py-3 text-sm font-medium text-[var(--aura-heading)] outline-none focus:border-[var(--aura-purple)] focus:bg-white focus:ring-4 focus:ring-[var(--aura-purple)]/10"
                  />
                </div>
              </div>

              <div className="pt-4 text-center">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[var(--aura-purple)] px-10 py-4 text-base font-bold text-white shadow-md transition-all duration-300 hover:bg-[var(--aura-purple-hover)] hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50 cursor-pointer"
                >
                  {loading ? "Processing..." : "Arrange a call back"}
                  <Send className="h-4 w-4" />
                </button>
              </div>

              <p className="text-center text-xs text-[var(--aura-body)] pt-2">
                🔒 Your contact details are 100% confidential. No spam, guaranteed.
              </p>
            </form>
          )}

        </div>

      </Container>
    </section>
  );
}

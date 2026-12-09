"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Code,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  Layers,
  ArrowRight,
  Globe,
  Sliders,
  CheckCircle2,
} from "lucide-react";

export function EmbedButtonGenerator() {
  // Config states
  const [trialDays, setTrialDays] = useState<number>(15);
  const [customDays, setCustomDays] = useState<string>("");
  const [buttonText, setButtonText] = useState<string>("Start Free Trial →");
  const [domainUrl, setDomainUrl] = useState<string>("https://srv2150597.hstgr.cloud");
  const [openNewTab, setOpenNewTab] = useState<boolean>(true);
  const [buttonStyle, setButtonStyle] = useState<"purple" | "dark" | "emerald" | "outline">("purple");
  const [activeCodeTab, setActiveCodeTab] = useState<"html" | "onclick" | "react" | "link">("html");

  // Copy feedback states
  const [copiedKey, setCopiedKey] = useState<string>("");

  const activeDays = customDays && Number(customDays) > 0 ? Number(customDays) : trialDays;

  // Build target URL
  const targetUrl = useMemo(() => {
    const cleanDomain = domainUrl.trim().replace(/\/+$/, "");
    return `${cleanDomain}/signup?trial=${activeDays}`;
  }, [domainUrl, activeDays]);

  // Style configurations
  const styleConfig = useMemo(() => {
    switch (buttonStyle) {
      case "dark":
        return {
          inlineCss:
            "display:inline-flex;align-items:center;gap:8px;background:#18181b;color:#ffffff;padding:14px 28px;border-radius:14px;font-weight:700;font-family:system-ui,-apple-system,sans-serif;text-decoration:none;box-shadow:0 10px 24px rgba(0,0,0,0.25);transition:all 0.2s ease;",
          previewClass:
            "bg-[#18181B] text-white shadow-[0_10px_24px_rgba(0,0,0,0.25)] hover:bg-zinc-800",
          reactClass:
            "inline-flex items-center gap-2 rounded-2xl bg-[#18181B] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-zinc-800 hover:-translate-y-0.5",
        };
      case "emerald":
        return {
          inlineCss:
            "display:inline-flex;align-items:center;gap:8px;background:#059669;color:#ffffff;padding:14px 28px;border-radius:14px;font-weight:700;font-family:system-ui,-apple-system,sans-serif;text-decoration:none;box-shadow:0 10px 24px rgba(5,150,105,0.3);transition:all 0.2s ease;",
          previewClass:
            "bg-emerald-600 text-white shadow-[0_10px_24px_rgba(5,150,105,0.3)] hover:bg-emerald-700",
          reactClass:
            "inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-emerald-700 hover:-translate-y-0.5",
        };
      case "outline":
        return {
          inlineCss:
            "display:inline-flex;align-items:center;gap:8px;background:#ffffff;color:#5d3fc2;border:2px solid #5d3fc2;padding:12px 26px;border-radius:14px;font-weight:700;font-family:system-ui,-apple-system,sans-serif;text-decoration:none;box-shadow:0 4px 14px rgba(93,63,194,0.12);transition:all 0.2s ease;",
          previewClass:
            "bg-white text-[#5D3FC2] border-2 border-[#5D3FC2] shadow-[0_4px_14px_rgba(93,63,194,0.12)] hover:bg-[#FAF7FF]",
          reactClass:
            "inline-flex items-center gap-2 rounded-2xl border-2 border-[#5D3FC2] bg-white px-7 py-3 text-sm font-bold text-[#5D3FC2] shadow-sm transition-all hover:bg-[#FAF7FF] hover:-translate-y-0.5",
        };
      case "purple":
      default:
        return {
          inlineCss:
            "display:inline-flex;align-items:center;gap:8px;background:#5d3fc2;color:#ffffff;padding:14px 28px;border-radius:14px;font-weight:700;font-family:system-ui,-apple-system,sans-serif;text-decoration:none;box-shadow:0 10px 24px rgba(93,63,194,0.3);transition:all 0.2s ease;",
          previewClass:
            "bg-[#5D3FC2] text-white shadow-[0_10px_24px_rgba(93,63,194,0.3)] hover:bg-[#4E34A7]",
          reactClass:
            "inline-flex items-center gap-2 rounded-2xl bg-[#5D3FC2] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(93,63,194,0.28)] transition-all hover:bg-[#4E34A7] hover:-translate-y-0.5",
        };
    }
  }, [buttonStyle]);

  // Code generator snippets
  const generatedCodes = useMemo(() => {
    const targetAttr = openNewTab ? ' target="_blank" rel="noopener noreferrer"' : "";

    const htmlSnippet = `<a href="${targetUrl}"${targetAttr} style="${styleConfig.inlineCss}">
  ${buttonText}
</a>`;

    const onclickSnippet = openNewTab
      ? `<button onclick="window.open('${targetUrl}', '_blank')" class="your-button-class">
  ${buttonText}
</button>`
      : `<button onclick="window.location.href='${targetUrl}'" class="your-button-class">
  ${buttonText}
</button>`;

    const reactSnippet = `import Link from "next/link";

<Link
  href="${targetUrl}"${targetAttr}
  className="${styleConfig.reactClass}"
>
  ${buttonText}
</Link>`;

    return {
      html: htmlSnippet,
      onclick: onclickSnippet,
      react: reactSnippet,
      link: targetUrl,
    };
  }, [targetUrl, buttonText, openNewTab, styleConfig]);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 2500);
  };

  return (
    <div className="relative min-h-screen bg-[#FCFBF8] text-[#1E1535] selection:bg-[#5D3FC2] selection:text-white pt-24 pb-20 md:pt-28 md:pb-28">
      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[26rem] w-[48rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(93,63,194,0.09)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute top-1/2 -right-32 h-80 w-80 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,184,0,0.05)_0%,transparent_70%)] blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        
        {/* HEADER */}
        <div className="mx-auto max-w-3xl text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 text-purple-800 text-xs font-bold px-3 py-1 mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            Developer &amp; Partner Embed Tool
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[var(--aura-heading)] leading-tight">
            Free Trial Button Embed Generator
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[var(--aura-body)]">
            Create ready-to-paste button codes to embed Aura 7-day, 15-day, or 30-day trial signups directly into any website, blog, or CRM portal.
          </p>
        </div>

        {/* 2-COLUMN STUDIO */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: CONTROLS & OPTIONS */}
          <div className="lg:col-span-5 rounded-3xl bg-white border border-[#ECE5F6] p-6 sm:p-7 shadow-xl shadow-purple-900/5 space-y-6">
            <div className="flex items-center gap-2 pb-3 border-b border-zinc-100">
              <Sliders className="h-5 w-5 text-[#5D3FC2]" />
              <h2 className="text-base font-bold text-[#1E1535]">Button Configuration</h2>
            </div>

            {/* 1. Trial Duration */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#4A4062] mb-2">
                1. Trial Duration (Days)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[7, 15, 30].map((days) => (
                  <button
                    key={days}
                    type="button"
                    onClick={() => {
                      setTrialDays(days);
                      setCustomDays("");
                    }}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      activeDays === days && !customDays
                        ? "bg-[#5D3FC2] text-white border-[#5D3FC2] shadow-sm"
                        : "bg-zinc-50 border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                    }`}
                  >
                    {days} Days {days === 30 ? "(1 Mo)" : ""}
                  </button>
                ))}
              </div>

              {/* Custom days input */}
              <div className="mt-2.5 flex items-center gap-2">
                <span className="text-xs text-zinc-500 whitespace-nowrap">Or custom:</span>
                <input
                  type="number"
                  min="1"
                  max="365"
                  value={customDays}
                  onChange={(e) => setCustomDays(e.target.value)}
                  placeholder="e.g. 14, 21, 60"
                  className="w-full rounded-xl border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-800 focus:outline-none focus:border-[#5D3FC2]"
                />
              </div>
            </div>

            {/* 2. Button Label Text */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#4A4062] mb-2">
                2. Button Label Text
              </label>
              <input
                type="text"
                value={buttonText}
                onChange={(e) => setButtonText(e.target.value)}
                placeholder="e.g. Start Free Trial →"
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm font-semibold text-zinc-800 focus:outline-none focus:border-[#5D3FC2]"
              />
              <div className="flex gap-2 mt-2">
                {["Start Free Trial →", "Claim 15-Day Trial", "Try Aura Free"].map((quick) => (
                  <button
                    key={quick}
                    type="button"
                    onClick={() => setButtonText(quick)}
                    className="text-[11px] text-zinc-500 hover:text-[#5D3FC2] underline"
                  >
                    {quick}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Button Theme */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#4A4062] mb-2">
                3. Button Styling Theme
              </label>
              <div className="grid grid-cols-2 gap-2">
                {([
                  { id: "purple", label: "Aura Purple" },
                  { id: "dark", label: "Dark Onyx" },
                  { id: "emerald", label: "Emerald Green" },
                  { id: "outline", label: "Clean Outline" },
                ] as const).map((th) => (
                  <button
                    key={th.id}
                    type="button"
                    onClick={() => setButtonStyle(th.id)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      buttonStyle === th.id
                        ? "bg-zinc-900 text-white border-zinc-900 shadow-sm"
                        : "bg-zinc-50 border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                    }`}
                  >
                    {th.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Target Window Behavior */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#4A4062] mb-2">
                4. Window Click Behavior
              </label>
              <label className="flex items-center gap-3 p-3 rounded-xl border border-zinc-200 bg-zinc-50 cursor-pointer hover:bg-zinc-100/70 transition-colors">
                <input
                  type="checkbox"
                  checked={openNewTab}
                  onChange={(e) => setOpenNewTab(e.target.checked)}
                  className="h-4 w-4 rounded text-[#5D3FC2] focus:ring-[#5D3FC2] cursor-pointer"
                />
                <span className="text-xs font-medium text-zinc-700">
                  Open in New Tab (<code>target=&quot;_blank&quot;</code>)
                </span>
              </label>
            </div>

            {/* 5. Destination Domain */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#4A4062] mb-2 flex items-center justify-between">
                <span>5. Destination CRM Domain</span>
                <span className="text-[10px] text-zinc-400 font-normal">Production or Local</span>
              </label>
              <div className="relative">
                <Globe className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  value={domainUrl}
                  onChange={(e) => setDomainUrl(e.target.value)}
                  placeholder="https://srv2150597.hstgr.cloud"
                  className="w-full rounded-xl border border-zinc-200 py-2.5 pl-10 pr-3 text-xs font-mono text-zinc-800 focus:outline-none focus:border-[#5D3FC2]"
                />
              </div>
              <div className="flex gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setDomainUrl("https://srv2150597.hstgr.cloud")}
                  className="text-[11px] text-zinc-500 hover:text-[#5D3FC2] underline"
                >
                  Hostinger Live
                </button>
                <button
                  type="button"
                  onClick={() => setDomainUrl("http://localhost:4200")}
                  className="text-[11px] text-zinc-500 hover:text-[#5D3FC2] underline"
                >
                  Localhost:4200
                </button>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: LIVE PREVIEW & CODE SNIPPETS */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Live Interactive Preview Card */}
            <div className="rounded-3xl bg-white border border-[#ECE5F6] p-6 sm:p-7 shadow-xl shadow-purple-900/5">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-100 mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Live Button Preview
                </span>
                <span className="text-[11px] font-mono rounded bg-purple-100 text-purple-700 px-2 py-0.5 font-bold">
                  {activeDays} Days Active
                </span>
              </div>

              {/* Centered Preview Canvas */}
              <div className="p-8 sm:p-12 rounded-2xl bg-[#F8F6FC] border border-dashed border-[#D6CAED] flex flex-col items-center justify-center text-center gap-3">
                <a
                  href={targetUrl}
                  target={openNewTab ? "_blank" : undefined}
                  rel={openNewTab ? "noopener noreferrer" : undefined}
                  className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${styleConfig.previewClass}`}
                >
                  {buttonText}
                </a>

                <p className="text-[11px] text-zinc-500 mt-2">
                  👆 Click the button above to test your configured link:{" "}
                  <code className="text-zinc-700 font-mono text-[10px] bg-white px-1.5 py-0.5 rounded border border-zinc-200">
                    {targetUrl}
                  </code>
                </p>
              </div>
            </div>

            {/* Generated Code Snippets Box */}
            <div className="rounded-3xl bg-zinc-950 text-white border border-zinc-800 p-6 sm:p-7 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-800">
                {/* Code Tabs */}
                <div className="flex items-center gap-1.5 bg-zinc-900 p-1 rounded-xl text-xs">
                  <button
                    type="button"
                    onClick={() => setActiveCodeTab("html")}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                      activeCodeTab === "html" ? "bg-white text-zinc-900 shadow" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    1. Standard HTML
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveCodeTab("onclick")}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                      activeCodeTab === "onclick" ? "bg-white text-zinc-900 shadow" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    2. Button OnClick
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveCodeTab("react")}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                      activeCodeTab === "react" ? "bg-white text-zinc-900 shadow" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    3. React / Next.js
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveCodeTab("link")}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                      activeCodeTab === "link" ? "bg-white text-zinc-900 shadow" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    4. Direct Link
                  </button>
                </div>

                {/* 1-Click Copy Button */}
                <button
                  type="button"
                  onClick={() => handleCopy(generatedCodes[activeCodeTab], activeCodeTab)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-purple-500 transition-colors cursor-pointer"
                >
                  {copiedKey === activeCodeTab ? (
                    <>
                      <Check className="h-3.5 w-3.5 stroke-[3] text-emerald-300" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code Pre Box */}
              <div className="mt-4">
                <pre className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 text-xs sm:text-[13px] font-mono text-zinc-200 overflow-x-auto leading-relaxed select-all">
                  <code>{generatedCodes[activeCodeTab]}</code>
                </pre>
              </div>

              <p className="mt-3 text-xs text-zinc-400 flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>
                  Ready to paste. Har website, WordPress, Webflow, custom HTML, aur React par bina kisi extra setup ke kaam karega.
                </span>
              </p>
            </div>

          </div>

        </div>

        {/* STEP-BY-STEP INSTRUCTIONS SECTION (Matching Screenshot) */}
        <div className="mt-16 rounded-3xl bg-white border border-[#ECE5F6] p-8 sm:p-10 shadow-lg">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#1E1535] mb-2">
              Website ke Button me Add Karne ka Quick Guide
            </h2>
            <p className="text-sm text-[#6A607F] leading-relaxed mb-8">
              Neeche ready-to-paste button guide hai. Isko kisi bhi website ya page par paste kar sakte hain, aur ye seedhe CRM ke <code>/signup</code> wizard ko kholta hai:
            </p>

            <div className="space-y-8 text-sm">
              
              {/* Point 1 */}
              <div>
                <h3 className="text-base font-bold text-[#1E1535] flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-100 text-purple-700 text-xs font-extrabold">
                    1
                  </span>
                  Simple Button (Har jagah chalega)
                </h3>
                <p className="mt-1 text-xs text-zinc-500">
                  Yeh complete inline styling wala button kisi bhi HTML page ya website par paste kar sakte hain:
                </p>
                <div className="mt-2.5">
                  <pre className="p-4 rounded-xl bg-zinc-900 text-purple-200 font-mono text-xs overflow-x-auto">
                    <code>{`<a href="https://srv2150597.hstgr.cloud/signup?trial=15"
   style="display:inline-flex;align-items:center;gap:8px;background:#5d3fc2;color:#ffffff;padding:14px 28px;border-radius:14px;font-weight:700;font-family:system-ui,sans-serif;text-decoration:none;box-shadow:0 10px 24px rgba(93,63,194,.3);">
  Start Free Trial →
</a>`}</code>
                  </pre>
                </div>
              </div>

              {/* Point 2 */}
              <div>
                <h3 className="text-base font-bold text-[#1E1535] flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-100 text-purple-700 text-xs font-extrabold">
                    2
                  </span>
                  Trial Duration Badalna
                </h3>
                <p className="mt-1 text-xs text-zinc-500">
                  Link ke aakhir ka number badal kar trial duration set karein:
                </p>
                <ul className="mt-2.5 space-y-1.5 pl-4 list-disc text-xs text-zinc-700 font-medium">
                  <li><strong>7 din:</strong> <code>https://srv2150597.hstgr.cloud/signup?trial=7</code></li>
                  <li><strong>15 din:</strong> <code>https://srv2150597.hstgr.cloud/signup?trial=15</code></li>
                  <li><strong>30 din (1 month):</strong> <code>https://srv2150597.hstgr.cloud/signup?trial=30</code></li>
                </ul>
              </div>

              {/* Point 3 */}
              <div>
                <h3 className="text-base font-bold text-[#1E1535] flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-100 text-purple-700 text-xs font-extrabold">
                    3
                  </span>
                  Kisi bhi purane button par lagana
                </h3>
                <p className="mt-1 text-xs text-zinc-500">
                  Agar aapka button pehle se bana hua hai, toh bas uska <code>href</code> ya <code>onclick</code> badal dein:
                </p>
                <div className="mt-2.5 space-y-2">
                  <pre className="p-3.5 rounded-xl bg-zinc-900 text-purple-200 font-mono text-xs overflow-x-auto">
                    <code>{`<a href="https://srv2150597.hstgr.cloud/signup?trial=15" class="aapka-purana-class">Start Free Trial</a>`}</code>
                  </pre>
                  <p className="text-xs text-zinc-500 font-semibold">&lt;button&gt; tag ho toh:</p>
                  <pre className="p-3.5 rounded-xl bg-zinc-900 text-purple-200 font-mono text-xs overflow-x-auto">
                    <code>{`<button onclick="window.location.href='https://srv2150597.hstgr.cloud/signup?trial=15'">Start Free Trial</button>`}</code>
                  </pre>
                </div>
              </div>

              {/* Point 4 */}
              <div>
                <h3 className="text-base font-bold text-[#1E1535] flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-100 text-purple-700 text-xs font-extrabold">
                    4
                  </span>
                  Naye Tab Mein Kholna
                </h3>
                <p className="mt-1 text-xs text-zinc-500">
                  Target attribute add karein taaki visitor purani website par rahe:
                </p>
                <div className="mt-2.5">
                  <pre className="p-3.5 rounded-xl bg-zinc-900 text-purple-200 font-mono text-xs overflow-x-auto">
                    <code>{`<a href="https://srv2150597.hstgr.cloud/signup?trial=15" target="_blank" rel="noopener noreferrer">Start Free Trial →</a>`}</code>
                  </pre>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

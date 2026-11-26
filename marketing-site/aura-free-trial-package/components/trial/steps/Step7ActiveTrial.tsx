import React from "react";
import Link from "next/link";
import { CheckCircle2, Copy, ExternalLink } from "lucide-react";
import { TrialCredentials } from "../types";

interface Step7ActiveTrialProps {
  credentials: TrialCredentials;
  email: string;
  copiedKey: string;
  copyToClipboard: (text: string, key: string) => void;
  trialDays?: number;
}

export function Step7ActiveTrial({
  credentials,
  email,
  copiedKey,
  copyToClipboard,
  trialDays = 7,
}: Step7ActiveTrialProps) {
  const activeDays = credentials.trialDays || trialDays || 7;

  return (
    <div className="mx-auto max-w-xl animate-in zoom-in-95 duration-300">
      <div className="overflow-hidden rounded-[2.5rem] border border-[#ECE5F6] bg-white p-6 sm:p-10 text-center shadow-[0_24px_80px_rgba(93,63,194,0.14)]">
        {/* Success Badge */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 ring-8 ring-emerald-500/5">
          <CheckCircle2 className="h-10 w-10 text-emerald-500" />
        </div>

        <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700 mb-3">
          🎉 Trial Successfully Activated in CRM
        </span>

        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1535]">
          Your {activeDays}-Day Free Trial is Live!
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-[#6A607F] leading-relaxed">
          An automated email with your login credentials and instant access link has been sent to{" "}
          <strong className="text-[#1E1535]">{email}</strong>.
        </p>

        {/* Credentials Highlight Card */}
        <div className="mt-6 text-left rounded-2xl bg-gradient-to-br from-[#2D176F] to-[#5D3FC2] p-5 sm:p-6 text-white shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-white/15">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FFD56B]">
              Aura CRM Login Details
            </span>
            <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
              {activeDays} Days Active
            </span>
          </div>

          <div className="mt-4 space-y-3 text-xs sm:text-sm">
            {credentials.tenantId && (
              <div className="flex items-center justify-between">
                <span className="text-white/70">Tenant Workspace ID:</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-purple-200">{credentials.tenantId}</span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(credentials.tenantId || "", "tenant")}
                    className="text-white/70 hover:text-white cursor-pointer"
                    title="Copy tenant ID"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between">
              <span className="text-white/70">Login Portal:</span>
              <a
                href={credentials.loginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#FFD56B] underline flex items-center gap-1 hover:text-white"
              >
                srv2150597.hstgr.cloud/login
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-white/70">Username / Email:</span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-white">{credentials.username}</span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(credentials.username, "user")}
                  className="text-white/70 hover:text-white cursor-pointer"
                  title="Copy username"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-white/70">Password:</span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-white">{credentials.password}</span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(credentials.password, "pass")}
                  className="text-white/70 hover:text-white cursor-pointer"
                  title="Copy password"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
              <span className="text-white/70">Valid Through:</span>
              <span className="font-bold text-emerald-300">{credentials.validUntil}</span>
            </div>
          </div>

          {copiedKey && (
            <div className="mt-3 text-center text-xs text-[#52FFA8] font-bold">
              ✓ Copied {copiedKey} to clipboard!
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-8 space-y-3">
          <a
            href={credentials.loginUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-2xl bg-[#5D3FC2] px-8 text-sm font-bold text-white shadow-[0_12px_28px_rgba(93,63,194,0.3)] transition-all hover:bg-[#4E34A7] hover:-translate-y-0.5 cursor-pointer"
          >
            Launch Aura CRM Dashboard
            <ExternalLink className="h-4 w-4" />
          </a>

          <Link
            href="/"
            className="inline-flex min-h-[2.75rem] w-full items-center justify-center text-xs font-bold text-[#5D3FC2] hover:underline cursor-pointer"
          >
            ← Return to Home Page
          </Link>
        </div>
      </div>
    </div>
  );
}

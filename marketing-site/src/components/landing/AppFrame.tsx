import {
  Calendar, User, Receipt, Users, BarChart3, Search, Settings, LayoutDashboard, ChevronDown, Send, Boxes, Crown,
} from "lucide-react";

const APP_NAV = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Calendar, label: "Appointments" },
  { icon: User, label: "Clients" },
  { icon: Receipt, label: "Billing" },
  { icon: Boxes, label: "Inventory" },
  { icon: Crown, label: "Memberships" },
  { icon: Send, label: "Marketing" },
  { icon: Users, label: "Team" },
  { icon: BarChart3, label: "Reports" },
] as const;

export type AppNavLabel = (typeof APP_NAV)[number]["label"];

export function AppFrame({
  title,
  breadcrumb,
  activeNav,
  toolbar,
  children,
}: {
  title: string;
  breadcrumb: string;
  activeNav: AppNavLabel;
  toolbar?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/70 shadow-[0_22px_70px_rgba(82,58,138,0.12)] ring-1 ring-white/60 backdrop-blur-xl">
      <div className="flex items-center gap-2 border-b border-[var(--aura-border)]/60 bg-white/60 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="truncate text-[11px] font-semibold text-[var(--aura-heading)]">
          AuraShine CRM
          <span className="mx-1 text-[var(--aura-muted)]/60">/</span>
          <span className="font-medium text-[var(--aura-muted)]">{breadcrumb}</span>
        </span>
        <span className="ml-auto hidden rounded-full bg-[var(--aura-lavender)]/70 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[var(--aura-purple)] sm:inline">
          Live
        </span>
      </div>

      <div className="flex bg-[#FBFAFF]">
        <aside className="flex w-11 shrink-0 flex-col items-center gap-1 border-r border-[var(--aura-border)]/60 bg-white py-2.5">
          <span className="mb-1 grid h-6 w-6 place-items-center rounded-lg bg-gradient-to-br from-[var(--aura-purple)] to-[#9B7BFF] text-[10px] font-black text-white">
            A
          </span>
          {APP_NAV.map(({ icon: Icon, label }) => {
            const active = label === activeNav;
            return (
              <span
                key={label}
                title={label}
                className={`grid h-7 w-7 place-items-center rounded-lg transition-colors ${active ? "bg-[var(--aura-lavender)] text-[var(--aura-purple)] ring-1 ring-[var(--aura-purple)]/15" : "text-[var(--aura-muted)]"}`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            );
          })}
          <span className="mt-auto grid h-7 w-7 place-items-center rounded-lg text-[var(--aura-muted)]">
            <Settings className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 border-b border-[var(--aura-border)]/60 bg-white px-3 py-2">
            <span className="truncate text-[11px] font-bold text-[var(--aura-heading)]">{title}</span>
            <div className="ml-auto flex items-center gap-1.5">
              {toolbar}
              <span className="hidden items-center gap-1 rounded-lg border border-[var(--aura-border)]/70 bg-[#FBFAFF] px-2 py-1 text-[10px] text-[var(--aura-muted)] sm:flex">
                <Search className="h-3 w-3" aria-hidden="true" />
                Search
              </span>
              <span className="hidden items-center gap-1 rounded-lg border border-[var(--aura-border)]/70 bg-white px-2 py-1 text-[10px] font-semibold text-[var(--aura-body)] md:flex">
                Bandra <ChevronDown className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--aura-lavender)] text-[9px] font-bold text-[var(--aura-purple)]">
                AS
              </span>
            </div>
          </div>
          <div className="min-h-[334px] p-3">{children}</div>
        </div>
      </div>
    </div>
  );
}

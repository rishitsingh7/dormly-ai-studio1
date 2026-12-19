import { useState } from "react";
import { Link, Outlet, useRouterState, type LinkProps } from "@tanstack/react-router";
import { Building2, PanelLeftClose, PanelLeftOpen, Menu, X, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DemoLogout } from "@/components/dormly/demo-session";

export type WorkspaceNavItem = {
  to: NonNullable<LinkProps["to"]>;
  title: string;
  icon: LucideIcon;
};
export function WorkspaceShell({
  role,
  navigation,
  detailParent,
  extraDetailParents = [],
  profileTo,
  profileName,
  profileLine,
  profileIcon: ProfileIcon,
  note,
  footer,
}: {
  role: "Student" | "Admin";
  navigation: readonly WorkspaceNavItem[];
  // Complaint detail pages have no sidebar entry of their own; they highlight this one.
  detailParent: string;
  extraDetailParents?: readonly { prefix: string; parent: string; title: string }[];
  profileTo: NonNullable<LinkProps["to"]>;
  profileName: string;
  profileLine: string;
  profileIcon: LucideIcon;
  note: string;
  footer: string;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const matchedDetail = extraDetailParents.find((entry) => path.includes(entry.prefix));
  const isCurrent = (to: string) =>
    path === to ||
    (to === detailParent && path.includes("/complaint/")) ||
    Boolean(matchedDetail && to === matchedDetail.parent);
  const current = navigation.find((n) => isCurrent(n.to));
  return (
    <div className={`student-workspace ${collapsed ? "sidebar-collapsed" : ""}`}>
      {mobileOpen && (
        <div className="student-backdrop" onClick={() => setMobileOpen(false)} aria-hidden="true" />
      )}
      <aside
        className={`student-sidebar ${mobileOpen ? "mobile-open" : ""}`}
        aria-label={`${role} sidebar`}
      >
        <div className="flex h-21 items-center justify-between gap-2 border-b border-forest-foreground/15 px-5">
          <Link to="/" aria-label="DORMLY home" className="flex items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Building2 size={22} />
            </span>
            <span className="sidebar-label font-display text-xl font-extrabold">DORMLY.</span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
          >
            <X />
          </Button>
        </div>
        <div className="sidebar-label px-6 pb-3 pt-7 text-[10px] font-semibold uppercase tracking-[.18em] text-forest-foreground/50">
          {role === "Student" ? "STUDENT WORKSPACE" : "ADMIN / WARDEN WORKSPACE"}
        </div>
        <nav className="space-y-1 px-3 py-3" aria-label={`${role} navigation`}>
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              title={item.title}
              aria-current={isCurrent(item.to) ? "page" : undefined}
              className="student-nav-link"
              onClick={() => setMobileOpen(false)}
            >
              <item.icon size={19} />
              <span className="sidebar-label">{item.title}</span>
            </Link>
          ))}
        </nav>
        <div className="mt-auto space-y-5 border-t border-forest-foreground/15 p-5">
          <div className="sidebar-label">
            <p className="text-xs font-medium">College project prototype</p>
            <p className="mt-2 text-xs leading-5 text-forest-foreground/60">{note}</p>
          </div>
          <div className="sidebar-label">
            <DemoLogout onDark />
          </div>
          <Button
            variant="hero"
            size="icon"
            className="sidebar-mini-logout hidden"
            title="Expand sidebar for logout"
            aria-label="Expand sidebar for logout"
            onClick={() => setCollapsed(false)}
          >
            <PanelLeftOpen />
          </Button>
        </div>
      </aside>
      <div className="student-main">
        <header className="student-topbar flex h-21 items-center justify-between gap-3 border-b border-border bg-card px-5 md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
            >
              <Menu />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hidden lg:inline-flex"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              onClick={() => setCollapsed(!collapsed)}
            >
              {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            </Button>
            <span className="truncate text-sm font-medium">
              {matchedDetail?.title ?? current?.title ?? "Complaint details"}
            </span>
            <span className="hidden rounded-full bg-sage px-2.5 py-1 text-[10px] font-semibold text-sage-foreground sm:inline-flex">
              {role} demo
            </span>
          </div>
          <Link
            to={profileTo}
            className="flex shrink-0 items-center gap-3"
            aria-label={role === "Student" ? "Open my profile" : "Open admin profile"}
          >
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold">{profileName}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{profileLine}</p>
            </div>
            <span className="flex size-9 items-center justify-center rounded-full bg-sage text-sage-foreground">
              <ProfileIcon size={20} />
            </span>
          </Link>
        </header>
        <div className="student-content">
          <Outlet />
        </div>
        <footer className="border-t border-border px-5 py-5 text-xs text-muted-foreground md:px-8">
          {footer}
        </footer>
      </div>
    </div>
  );
}

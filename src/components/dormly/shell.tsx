import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Building2, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DemoLogout, useDemoSession } from "@/components/dormly/demo-session";
import { demoDestination } from "@/lib/demo-auth";

export function Brand() {
  return (
    <Link to="/" aria-label="DORMLY home" className="inline-flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Building2 size={22} strokeWidth={1.8} />
      </span>
      <span className="font-display text-2xl font-extrabold">
        DORMLY<span className="text-primary">.</span>
      </span>
    </Link>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const session = useDemoSession();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <header className="public-header border-b border-border bg-background">
      <div className="page-container flex h-22 items-center justify-between gap-6">
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-9 text-sm md:flex">
          {(
            [
              { to: "/", label: "Home" },
              { to: "/features", label: "Features" },
              { to: "/how-it-works", label: "How it works" },
            ] as const
          ).map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={pathname === item.to ? "page" : undefined}
              className={
                pathname === item.to
                  ? "font-semibold text-primary"
                  : "text-muted-foreground transition-colors hover:text-foreground"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-5 md:flex">
          {session ? (
            <>
              <Button variant="ghost" asChild>
                <Link to={demoDestination(session.role)}>My demo</Link>
              </Button>
              <DemoLogout />
            </>
          ) : (
            <>
              <Button variant="ghost" asChild>
                <Link to="/login">Log in</Link>
              </Button>
              <Button asChild>
                <Link to="/login">
                  Get started <ArrowUpRight />
                </Link>
              </Button>
            </>
          )}
        </div>
        <Button
          className="md:hidden"
          variant="ghost"
          size="icon"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav
          aria-label="Mobile navigation"
          className="page-container flex flex-col gap-5 pb-6 md:hidden"
        >
          {(
            [
              { to: "/", label: "Home" },
              { to: "/features", label: "Features" },
              { to: "/how-it-works", label: "How it works" },
            ] as const
          ).map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="text-sm font-medium"
            >
              {item.label}
            </Link>
          ))}
          {session ? (
            <>
              <Link
                to={demoDestination(session.role)}
                onClick={() => setOpen(false)}
                className="text-sm font-medium"
              >
                My demo
              </Link>
              <div onClick={() => setOpen(false)}>
                <DemoLogout />
              </div>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className="text-sm font-medium">
                Log in
              </Link>
              <Link to="/login" onClick={() => setOpen(false)} className="text-sm font-medium">
                Get started
              </Link>
            </>
          )}
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  const session = useDemoSession();
  return (
    <footer className="mt-6 border-t border-border">
      <div className="page-container flex flex-col justify-between gap-6 py-9 sm:flex-row sm:items-center">
        <div>
          <Brand />
          <p className="mt-3 text-xs text-muted-foreground">Better hostel living. Together.</p>
        </div>
        <p className="text-xs text-muted-foreground">© 2026 DORMLY. All rights reserved.</p>
        <div className="flex gap-6 text-xs text-muted-foreground">
          <Link to="/features">Features</Link>
          {session ? (
            <Link to={demoDestination(session.role)}>My demo</Link>
          ) : (
            <Link to="/login">Log in</Link>
          )}
        </div>
      </div>
    </footer>
  );
}

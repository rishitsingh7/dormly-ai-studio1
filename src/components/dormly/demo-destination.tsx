import { Link } from "@tanstack/react-router";
import { GraduationCap, Building2, CircleCheck } from "lucide-react";
import { DemoLogout } from "@/components/dormly/demo-session";
import type { DemoSession } from "@/lib/demo-auth";

// Only a login destination: intentionally no dashboard tools, records, or simulated activity.
export function DemoDestination({ session }: { session: DemoSession }) {
  const student = session.role === "student";
  const Icon = student ? GraduationCap : Building2;
  return (
    <main className="page-container min-h-[65vh] py-12 md:py-16">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground">
          <CircleCheck size={14} /> Demo login successful
        </span>
        <span className="mt-8 flex size-14 items-center justify-center rounded-lg bg-sage text-sage-foreground">
          <Icon size={30} />
        </span>
        <h1 className="section-heading mt-5">
          {student ? "Student Dashboard" : "Admin Dashboard"}
        </h1>
        <p className="mt-4 text-base text-muted-foreground">
          Welcome to DORMLY, {student ? "student" : "admin/warden"}.
        </p>
        <dl className="mt-8 border-y border-border py-5 text-sm">
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <dt className="text-muted-foreground">Demo account</dt>
            <dd className="font-medium break-all">{session.email}</dd>
          </div>
        </dl>
        <p className="mt-6 text-sm leading-7 text-muted-foreground">
          This college-project prototype demonstrates login and role-based navigation only.
          Dashboard features are not built yet. No real account has been created. Refreshing the
          page ends your demo session.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <DemoLogout />
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground">
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

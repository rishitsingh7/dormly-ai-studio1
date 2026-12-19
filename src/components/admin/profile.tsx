import { ShieldCheck } from "lucide-react";
import { PageHeading } from "@/components/student/common";
import { DemoLogout } from "@/components/dormly/demo-session";
import { admin } from "@/lib/student-data";
export function AdminProfile() {
  return (
    <main>
      <PageHeading
        eyebrow="DORMLY · ADMIN / WARDEN"
        title="Admin profile"
        description="Your role in the DORMLY community."
      />
      <section className="profile-panel max-w-3xl">
        <div className="flex flex-wrap items-center gap-5 border-b border-border pb-7">
          <span className="flex size-18 items-center justify-center rounded-full bg-sage text-sage-foreground">
            <ShieldCheck size={33} />
          </span>
          <div>
            <h2 className="text-2xl font-bold">{admin.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {admin.role} · {admin.staffId}
            </p>
            <span className="mt-3 inline-flex rounded-full bg-accent px-3 py-1 text-xs text-accent-foreground">
              Demo profile
            </span>
          </div>
        </div>
        <dl className="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {[
            ["Email", admin.email],
            ["Hostel", admin.hostel],
            ["Office", admin.office],
            ["Office hours", admin.hours],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-2 break-words text-sm font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="my-8 border-t border-border pt-6 text-xs leading-7 text-muted-foreground">
          This is a preset demo admin profile, not a real account. Logging out returns you to the
          login page; your demo records stay in this browser until Reset Demo Data or site storage is cleared.
        </p>
        <DemoLogout />
      </section>
    </main>
  );
}

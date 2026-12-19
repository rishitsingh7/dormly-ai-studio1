import { Link, type LinkProps } from "@tanstack/react-router";
import {
  MessageSquareText,
  Clock3,
  CircleCheck,
  Flag,
  Wrench,
  WashingMachine,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { usePrototypeData } from "@/components/dormly/prototype-store";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog";
import { StatusBadge } from "@/components/student/common";
import { admin, adminCounts, formatDate, formatTime, recentActivity } from "@/lib/student-data";
export function AdminHome() {
  const { data, resetData, ready } = usePrototypeData();
  const counts = adminCounts(data);
  const stats: {
    title: string;
    value: number;
    icon: LucideIcon;
    tone: string;
    to: NonNullable<LinkProps["to"]>;
  }[] = [
    {
      title: "Total complaints",
      value: counts.total,
      icon: MessageSquareText,
      tone: "bg-blue text-blue-foreground",
      to: "/admin-dashboard/complaints",
    },
    {
      title: "Pending complaints",
      value: counts.pending,
      icon: Clock3,
      tone: "bg-gold text-gold-foreground",
      to: "/admin-dashboard/complaints",
    },
    {
      title: "Resolved complaints",
      value: counts.resolved,
      icon: CircleCheck,
      tone: "bg-sage text-sage-foreground",
      to: "/admin-dashboard/complaints",
    },
    {
      title: "Escalated complaints",
      value: counts.escalated,
      icon: Flag,
      tone: "bg-accent text-accent-foreground",
      to: "/admin-dashboard/escalated",
    },
    {
      title: "Pending maintenance requests",
      value: counts.pendingMaintenance,
      icon: Wrench,
      tone: "bg-gold text-gold-foreground",
      to: "/admin-dashboard/maintenance",
    },
    {
      title: "Active laundry sessions",
      value: counts.activeLaundry,
      icon: WashingMachine,
      tone: "bg-blue text-blue-foreground",
      to: "/admin-dashboard/laundry",
    },
  ];
  const attention = data.complaints
    .filter((c) => c.status === "Escalated" || c.status === "Submitted")
    .slice(0, 4);
  return (
    <main>
      <div className="workspace-heading mb-7">
        <div>
          <p className="mb-2 text-xs font-medium text-muted-foreground">
            {admin.hostel}, at a glance
          </p>
          <h1 className="text-3xl font-bold">Welcome back, {admin.name}.</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Everything students have raised, in one calm place.
          </p>
        </div>
      </div>
      <section
        aria-label="Hostel statistics"
        className="mb-8 grid grid-cols-2 gap-4 xl:grid-cols-3"
      >
        {stats.map((item) => (
          <Link
            key={item.title}
            to={item.to}
            className="stat-card feature-card border border-border bg-card"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs leading-5 text-muted-foreground">{item.title}</span>
              <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-md ${item.tone}`}
              >
                <item.icon size={17} />
              </span>
            </div>
            <p className="mt-4 text-3xl font-semibold">{item.value}</p>
          </Link>
        ))}
      </section>
      <div className="grid gap-8 xl:grid-cols-[1.4fr_1fr]">
        <section>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold">Needs your attention</h2>
            <Link to="/admin-dashboard/complaints" className="text-xs font-semibold text-primary">
              View all →
            </Link>
          </div>
          <div className="record-list divide-y divide-border border border-border bg-card">
            {attention.map((c) => (
              <Link
                key={c.id}
                to="/admin-dashboard/complaint/$id"
                params={{ id: c.id }}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-5"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{c.title}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {c.id} · {c.studentName} · {formatDate(c.date)}
                  </p>
                </div>
                <span className="flex items-center gap-2">
                  <StatusBadge status={c.status} />
                  <ArrowRight size={15} className="text-muted-foreground" />
                </span>
              </Link>
            ))}
            {attention.length === 0 && (
              <p className="empty-state border-0">
                <CircleCheck />
                No new or escalated complaints right now.
              </p>
            )}
          </div>
        </section>
        <section>
          <h2 className="mb-4 text-lg font-bold">Recent activity</h2>
          <div className="activity-panel">
            <ol className="space-y-4">
              {recentActivity(data).map((a, index) => (
                <li key={`${a.id}-${index}`} className="flex gap-3">
                  <span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-sage text-sage-foreground">
                    <CircleCheck size={14} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs leading-6">{a.text}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {a.id} · {a.title} · {formatDate(a.date)} {formatTime(a.date)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            {recentActivity(data).length === 0 && (
              <p className="empty-state border-0">
                <Clock3 />
                No recent activity yet.
              </p>
            )}
          </div>
        </section>
      </div>
      <div className="reset-panel mt-8">
        <div>
          <h2>Demo data controls</h2>
          <p>
            Restore the original sample complaints, maintenance requests, and laundry sessions in
            this browser.
          </p>
        </div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" disabled={!ready}>
              Reset Demo Data
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Reset Demo Data?</AlertDialogTitle>
              <AlertDialogDescription>
                This replaces all shared demo complaints, maintenance requests, laundry sessions,
                and their history with the original sample records in this browser. Both dashboards
                will show the reset records. This cannot be undone. Your login and profiles stay
                unchanged.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={resetData}>Reset demo records</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </main>
  );
}

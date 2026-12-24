import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Plus,
  MessageSquareText,
  Clock3,
  CircleCheck,
  WashingMachine,
  Wrench,
  GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStudentData } from "./store";
import { StatusBadge } from "./common";
import {
  dashboardCounts,
  isActiveComplaint,
  student,
  formatDate,
  formatTime,
  recentActivity,
} from "@/lib/student-data";
import lounge from "@/assets/lounge.png.asset.json";
export function StudentHome() {
  const { data } = useStudentData();
  const counts = dashboardCounts(data);
  const activeComplaints = data.complaints.filter(isActiveComplaint);
  const activities = recentActivity(data, 5, "student");
  return (
    <main>
      <div className="workspace-heading mb-7">
        <div>
          <p className="mb-2 text-xs font-medium text-muted-foreground">Your hostel, at a glance</p>
          <h1 className="text-3xl font-bold">Welcome back, {student.name.split(" ")[0]}.</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            A little less hassle. A little more time for you.
          </p>
        </div>
        <Button asChild>
          <Link to="/student-dashboard/complaints">
            <Plus /> New complaint
          </Link>
        </Button>
      </div>
      <div className="student-welcome mb-7 flex items-center justify-between gap-6">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-sage-foreground">
            <GraduationCap size={17} /> {student.hostel} · Room {student.room}
          </span>
          <h2 className="mt-3 text-xl font-bold">Make yourself at home.</h2>
          <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
            Your requests, laundry sessions, and community updates—all in one place.
          </p>
        </div>
        <img
          src={lounge.url}
          alt="Students in a welcoming hostel lounge"
          className="hidden h-27 w-44 shrink-0 rounded-lg object-cover xl:block"
        />
      </div>
      <section
        aria-label="Student statistics"
        className="mb-8 grid grid-cols-2 gap-4 xl:grid-cols-4"
      >
        {[
          {
            title: "Total complaints",
            value: counts.total,
            icon: MessageSquareText,
            tone: "bg-blue text-blue-foreground",
          },
          {
            title: "Active complaints",
            value: counts.pending,
            icon: Clock3,
            tone: "bg-gold text-gold-foreground",
          },
          {
            title: "Resolved complaints",
            value: counts.resolved,
            icon: CircleCheck,
            tone: "bg-sage text-sage-foreground",
          },
          {
            title: "Active laundry bookings",
            value: counts.laundry,
            icon: WashingMachine,
            tone: "bg-accent text-accent-foreground",
          },
        ].map((item) => (
          <article key={item.title} className="stat-card border border-border bg-card">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs leading-5 text-muted-foreground">{item.title}</span>
              <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-md ${item.tone}`}
              >
                <item.icon size={17} />
              </span>
            </div>
            <p className="mt-4 text-3xl font-semibold">{item.value}</p>
          </article>
        ))}
      </section>
      <section className="mb-8">
        <h2 className="mb-4 text-lg font-bold">A good place to start</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {(
            [
              {
                to: "/student-dashboard/complaints",
                title: "Submit a complaint",
                text: "Let us know what needs attention.",
                icon: MessageSquareText,
              },
              {
                to: "/student-dashboard/laundry",
                title: "Book a laundry machine",
                text: "A fresh start for your laundry day.",
                icon: WashingMachine,
              },
              {
                to: "/student-dashboard/maintenance",
                title: "Raise a maintenance request",
                text: "Small fixes. A better living space.",
                icon: Wrench,
              },
            ] as const
          ).map((item) => (
            <Link
              to={item.to}
              key={item.to}
              className="feature-card rounded-lg border border-border bg-card p-5"
            >
              <item.icon size={21} className="text-sage-foreground" />
              <div className="mt-4 flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <ArrowRight size={16} className="shrink-0 text-muted-foreground" />
              </div>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">{item.text}</p>
            </Link>
          ))}
        </div>
      </section>
      <div className="grid gap-8 xl:grid-cols-[1.4fr_1fr]">
        <section>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold">Recent active complaints</h2>
            <Link
              to="/student-dashboard/track-complaints"
              className="text-xs font-semibold text-primary"
            >
              View all →
            </Link>
          </div>
          <div className="record-list divide-y divide-border border border-border bg-card">
            {activeComplaints.slice(0, 3).map((c) => (
              <Link
                key={c.id}
                to="/student-dashboard/complaint/$id"
                params={{ id: c.id }}
                className="flex flex-wrap items-center justify-between gap-3 p-5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium">{c.title}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {c.id} · {formatDate(c.date)}
                  </p>
                </div>
                <StatusBadge status={c.status} />
              </Link>
            ))}
            {activeComplaints.length === 0 && (
              <p className="empty-state border-0">
                <MessageSquareText />
                {data.complaints.length === 0
                  ? "No complaints submitted yet."
                  : "No active complaints right now. Check Track Complaints for resolved history."}
              </p>
            )}
          </div>
        </section>
        <section>
          <h2 className="mb-4 text-lg font-bold">Recent activity</h2>
          <div className="activity-panel">
            <ol className="space-y-4">
              {activities.map((a, index) => (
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
            {activities.length === 0 && (
              <p className="empty-state border-0">
                <Clock3 />
                No recent activity yet.
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, EyeOff, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrototypeData } from "@/components/dormly/prototype-store";
import { PageHeading, StatusBadge } from "@/components/student/common";
import { ManagePanel } from "./manage-panel";
import {
  adminCounts,
  complaintIdentity,
  filterComplaints,
  findStudent,
  formatDate,
  formatTime,
  manageComplaint,
  statuses,
  type AdminChange,
  type Complaint,
  type ComplaintFilter,
} from "@/lib/student-data";
const eyebrow = "DORMLY · ADMIN / WARDEN";
function AnonymousTag() {
  return (
    <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">
      <EyeOff size={11} /> Anonymous to students
    </span>
  );
}
function useManageComplaint() {
  const { setData } = usePrototypeData();
  return (id: string, change: AdminChange) =>
    setData((d) => manageComplaint(d, id, change, new Date().toISOString()));
}
export function AdminComplaints() {
  const { data } = usePrototypeData();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ComplaintFilter>("Active");
  const counts = adminCounts(data);
  const filtered = filterComplaints(data.complaints, status, search, true);
  return (
    <main>
      <PageHeading
        eyebrow={eyebrow}
        title="Complaint management"
        description="Active complaints appear by default. Resolved complaints move to Resolved history so you can reference or reopen them anytime."
      />
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant={status === "Active" ? "role" : "outline"}
          size="sm"
          aria-pressed={status === "Active"}
          onClick={() => setStatus("Active")}
        >
          Active ({counts.pending})
        </Button>
        <Button
          type="button"
          variant={status === "Resolved" ? "role" : "outline"}
          size="sm"
          aria-pressed={status === "Resolved"}
          onClick={() => setStatus("Resolved")}
        >
          Resolved history ({counts.resolved})
        </Button>
        <div className="relative">
          <Search size={17} className="absolute left-3 top-3.5 text-muted-foreground" />
          <input
            className="auth-input pl-10"
            aria-label="Search complaints"
            placeholder="Search title, ID, student or category"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          aria-label="Filter complaint status"
          className="auth-input w-auto"
          value={status}
          onChange={(e) => setStatus(e.target.value as ComplaintFilter)}
        >
          <option value="Active">Active</option>
          <option value="Resolved">Resolved history</option>
          <option value="All">All</option>
          {statuses
            .filter((s) => s !== "Resolved")
            .map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
        </select>
      </div>
      <div className="table-container overflow-x-auto rounded-lg border border-border bg-card">
        <table className="student-table">
          <thead>
            <tr>
              <th>Complaint ID</th>
              <th>Complaint</th>
              <th>Student</th>
              <th>Submitted</th>
              <th>Assigned to</th>
              <th>Status</th>
              <th aria-label="Open" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id}>
                <td
                  data-label="Complaint ID"
                  className="whitespace-nowrap text-xs text-muted-foreground"
                >
                  {c.id}
                </td>
                <td data-label="Complaint" className="min-w-64">
                  <div>
                    <Link
                      className="font-medium text-foreground hover:text-primary"
                      to="/admin-dashboard/complaint/$id"
                      params={{ id: c.id }}
                    >
                      {c.title}
                    </Link>
                    <p className="mt-1 text-xs text-muted-foreground">{c.category}</p>
                    <p className="mt-2 line-clamp-2 text-xs leading-5 text-muted-foreground">
                      {c.description}
                    </p>
                  </div>
                </td>
                <td data-label="Student" className="whitespace-nowrap">
                  <div>
                    <p className="text-sm">{complaintIdentity(c, "warden")}</p>
                    <p className="text-xs text-muted-foreground">
                      {findStudent(c.studentId)?.room ?? c.studentId}
                    </p>
                    {c.anonymous && <AnonymousTag />}
                  </div>
                </td>
                <td
                  data-label="Submitted"
                  className="whitespace-nowrap text-xs text-muted-foreground"
                >
                  {formatDate(c.date)}
                </td>
                <td
                  data-label="Assigned to"
                  className="whitespace-nowrap text-xs text-muted-foreground"
                >
                  {c.assignedTo ?? "Not assigned"}
                </td>
                <td data-label="Status">
                  <StatusBadge status={c.status} />
                </td>
                <td data-label="Action">
                  <Button asChild size="sm" variant="outline">
                    <Link
                      to="/admin-dashboard/complaint/$id"
                      params={{ id: c.id }}
                      aria-label={`Open ${c.id}`}
                    >
                      Open <ArrowRight />
                    </Link>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="empty-state border-0">
            <Search />
            {status === "Active" && !search.trim()
              ? "No active complaints right now. Switch to Resolved history to review past complaints."
              : status === "Resolved" && !search.trim()
                ? "No resolved complaints in history yet."
                : "No complaints match your search or selected status."}
          </p>
        )}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        {filtered.length} of {data.complaints.length} complaints ({counts.pending} active ·{" "}
        {counts.resolved} resolved) · Shared with the student demo
      </p>
    </main>
  );
}
function StudentIdentity({ c }: { c: Complaint }) {
  const s = findStudent(c.studentId);
  return (
    <div className="border-y border-border py-5">
      <h3 className="text-sm font-bold">Submitted by</h3>
      <p className="mt-3 text-sm font-medium">{complaintIdentity(c, "warden")}</p>
      <p className="mt-1 break-words text-xs leading-6 text-muted-foreground">
        {c.studentId}
        {s ? ` · Room ${s.room}, ${s.hostel} · ${s.email}` : ""}
      </p>
      <p className="mt-2 text-xs leading-6 text-muted-foreground">
        {c.anonymous
          ? "Submitted anonymously. Other students see “Anonymous student”; the identity is shown to you for investigation only."
          : "Named submission."}
      </p>
    </div>
  );
}
export function AdminComplaintDetails({ id }: { id: string }) {
  const { data } = usePrototypeData();
  const manage = useManageComplaint();
  const c = data.complaints.find((item) => item.id === id);
  const back = (
    <Link
      to="/admin-dashboard/complaints"
      className="mb-6 inline-flex items-center gap-2 text-xs text-muted-foreground"
    >
      <ArrowLeft size={15} />
      Back to complaints
    </Link>
  );
  if (!c)
    return (
      <main>
        {back}
        <PageHeading
          eyebrow={eyebrow}
          title="Complaint not found"
          description="This complaint is not in the current demo records."
        />
      </main>
    );
  return (
    <main>
      {back}
      <PageHeading
        eyebrow={eyebrow}
        title={c.title}
        description={`${c.id} · ${c.category} · Submitted ${formatDate(c.date)}`}
      />
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <StatusBadge status={c.status} />
        <span className="text-xs text-muted-foreground">
          {c.assignedTo ? `Assigned to ${c.assignedTo}` : "Not assigned yet"}
        </span>
        {c.anonymous && <AnonymousTag />}
      </div>
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <section className="min-w-0">
          <h2 className="text-lg font-bold">Complaint details</h2>
          <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-8 text-muted-foreground">
            {c.description}
          </p>
          {c.attachment && (
            <figure className="mt-6">
              <img
                src={c.attachment.url}
                alt={`Photo attached to ${c.title}`}
                className="max-h-80 max-w-full rounded-lg object-contain"
              />
              <figcaption className="mt-2 break-all text-xs text-muted-foreground">
                {c.attachment.name}
              </figcaption>
            </figure>
          )}
          {c.escalationReason && (
            <div className="mt-6 rounded-lg bg-accent p-4 text-accent-foreground">
              <h3 className="text-xs font-bold uppercase tracking-wider">Reason for escalation</h3>
              <p className="mt-2 text-sm leading-7">{c.escalationReason}</p>
            </div>
          )}
          <div className="mt-8">
            <StudentIdentity c={c} />
          </div>
          <h2 className="mb-4 mt-8 text-lg font-bold">Assign, update and respond</h2>
          <ManagePanel
            recordId={c.id}
            status={c.status}
            assignedTo={c.assignedTo}
            messageLabel="Response to the student"
            messagePlaceholder="Write a response or update the student will see."
            onSave={(change) => manage(c.id, change)}
          />
        </section>
        <section className="activity-panel self-start">
          <h2 className="text-lg font-bold">Updates & progress</h2>
          <ol className="progress-timeline mt-6 space-y-5 border-l border-border pl-5">
            {c.updates.map((u, i) => (
              <li key={`${u.date}-${i}`}>
                <p className="text-xs text-muted-foreground">
                  {formatDate(u.date)} · {formatTime(u.date)}
                  {u.from === "warden" ? " · Warden" : ""}
                </p>
                <p className="mt-2 text-sm leading-7">{u.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}
export function AdminEscalated() {
  const { data } = usePrototypeData();
  const manage = useManageComplaint();
  const escalated = data.complaints.filter((c) => c.status === "Escalated");
  return (
    <main>
      <PageHeading
        eyebrow={eyebrow}
        title="Escalated complaints"
        description="Complaints students asked you to look at again. Review, respond and move them forward."
      />
      {escalated.length === 0 && (
        <p className="empty-state">
          <EyeOff />
          No complaints are escalated right now.
        </p>
      )}
      <div className="space-y-6">
        {escalated.map((c) => (
          <article key={c.id} className="rounded-lg border border-border bg-card p-5 md:p-6">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
              <div className="min-w-0">
                <h2 className="text-base font-bold">{c.title}</h2>
                <p className="mt-2 text-xs text-muted-foreground">
                  {c.id} · {c.category} · {formatDate(c.date)}
                </p>
              </div>
              <StatusBadge status={c.status} />
            </div>
            <div className="mt-5 grid gap-6 lg:grid-cols-2">
              <div className="min-w-0">
                <div className="rounded-lg bg-accent p-4 text-accent-foreground">
                  <h3 className="text-xs font-bold uppercase tracking-wider">
                    Reason for escalation
                  </h3>
                  <p className="mt-2 text-sm leading-7">
                    {c.escalationReason ?? "No reason was given by the student."}
                  </p>
                </div>
                <p className="mt-4 break-words text-sm leading-7 text-muted-foreground">
                  {c.description}
                </p>
                <p className="mt-4 text-xs text-muted-foreground">
                  Raised by {complaintIdentity(c, "warden")}
                  {c.anonymous ? " (anonymous to other students)" : ""} ·{" "}
                  {c.assignedTo ? `Assigned to ${c.assignedTo}` : "Not assigned yet"}
                </p>
                <Button asChild size="sm" variant="outline" className="mt-4">
                  <Link to="/admin-dashboard/complaint/$id" params={{ id: c.id }}>
                    Review full details <ArrowRight />
                  </Link>
                </Button>
              </div>
              <ManagePanel
                recordId={c.id}
                status={c.status}
                assignedTo={c.assignedTo}
                messageLabel="Response to the student"
                messagePlaceholder="Explain what will happen next."
                onSave={(change) => manage(c.id, change)}
              />
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

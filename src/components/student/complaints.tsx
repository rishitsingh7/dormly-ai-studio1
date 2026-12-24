import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  Send,
  ShieldCheck,
  UserRound,
  Search,
  ArrowLeft,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStudentData } from "./store";
import { PageHeading, PhotoInput, StatusBadge } from "./common";
import {
  addComplaint,
  complaintCategories,
  complaintIdentity,
  dashboardCounts,
  escalateComplaint,
  filterComplaints,
  formatDate,
  formatTime,
  statuses,
  type Attachment,
  type ComplaintFilter,
} from "@/lib/student-data";
export function ComplaintForm() {
  const { setData, ready } = useStudentData();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [attachment, setAttachment] = useState<Attachment>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <main>
      <PageHeading
        title="Submit a complaint"
        description="Every concern matters. Tell us what needs attention in your hostel."
      />
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_280px]">
        <form
          noValidate
          className="student-form workspace-panel"
          onSubmit={async (event) => {
            event.preventDefault();
            if (busy) return;
            if (!ready) {
              setError("Demo records are still loading. Please try again in a moment.");
              return;
            }
            if (!title.trim() || !category || !description.trim()) {
              setError("Please provide a complaint title, category, and description.");
              return;
            }
            setError("");
            setBusy(true);
            setData((data) =>
              addComplaint(
                data,
                {
                  title: title.trim(),
                  category,
                  description: description.trim(),
                  anonymous,
                  ...(attachment ? { attachment } : {}),
                },
                new Date().toISOString(),
              ),
            );
            await navigate({ to: "/student-dashboard/track-complaints" });
          }}
        >
          <div className="form-intro">
            <h2>Complaint details</h2>
            <p>
              Fields marked with * are required. Choose a category for hostel-life, service, or
              administrative concerns so the warden can act quickly.
            </p>
          </div>
          <label htmlFor="complaint-title">
            Complaint title
            <span aria-hidden="true" className="required-marker">
              *
            </span>
            <input
              id="complaint-title"
              value={title}
              maxLength={120}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="A short summary of your concern"
              className="auth-input mt-2"
            />
          </label>
          <label htmlFor="category">
            Category
            <span aria-hidden="true" className="required-marker">
              *
            </span>
            <select
              id="category"
              aria-label="Category"
              className="auth-input mt-2"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Choose a category</option>
              {complaintCategories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label htmlFor="description">
            Description
            <span aria-hidden="true" className="required-marker">
              *
            </span>
            <textarea
              id="description"
              className="auth-input mt-2"
              maxLength={3000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Where is the issue? When did it start? Include any helpful details."
            />
          </label>
          <PhotoInput attachment={attachment} onChange={setAttachment} />
          <fieldset>
            <legend className="mb-3">Submission identity</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <Button
                variant={!anonymous ? "role" : "outline"}
                type="button"
                aria-pressed={!anonymous}
                className="h-12"
                onClick={() => setAnonymous(false)}
              >
                <UserRound /> Named submission
              </Button>
              <Button
                variant={anonymous ? "role" : "outline"}
                type="button"
                aria-pressed={anonymous}
                className="h-12"
                onClick={() => setAnonymous(true)}
              >
                <ShieldCheck /> Anonymous submission
              </Button>
            </div>
            <p className="mt-3 text-xs leading-6 text-muted-foreground">
              {anonymous
                ? "Anonymous: your name is hidden from other students. Your actual identity remains available to the admin/warden for investigation."
                : "Named: this complaint is submitted under your demo student name."}
            </p>
          </fieldset>
          {error && (
            <p role="alert" className="feedback feedback-error">
              <AlertCircle />
              <span>{error}</span>
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={busy || !ready}>
              <Send />
              {busy ? "Submitting…" : !ready ? "Loading…" : "Submit complaint"}
            </Button>
            <Button asChild variant="outline">
              <Link to="/student-dashboard/track-complaints">View my complaints</Link>
            </Button>
          </div>
        </form>
        <aside className="form-guidance">
          <ShieldCheck size={25} className="text-sage-foreground" />
          <h2 className="mt-4 text-base font-bold">Your voice, your choice.</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Named or anonymous, every complaint has a place here.
          </p>
          <p className="mt-5 text-xs leading-6 text-muted-foreground">
            This prototype shows your complaint in the Admin/Warden demo dashboard. It is not sent
            to a real warden or shared with other students.
          </p>
        </aside>
      </div>
    </main>
  );
}
export function TrackComplaints() {
  const { data } = useStudentData();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ComplaintFilter>("Active");
  const counts = dashboardCounts(data);
  const filtered = filterComplaints(data.complaints, status, search);
  return (
    <main>
      <PageHeading
        title="Track complaints"
        description="Active complaints appear by default. Switch to Resolved history anytime to review completed records and warden updates."
      />
      <div className="mb-6 flex flex-wrap justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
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
              placeholder="Search title, ID or category"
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
        <Button asChild>
          <Link to="/student-dashboard/complaints">
            New complaint <ArrowUpRight />
          </Link>
        </Button>
      </div>
      <div className="table-container overflow-x-auto rounded-lg border border-border bg-card">
        <table className="student-table">
          <thead>
            <tr>
              <th>Complaint ID</th>
              <th>Complaint</th>
              <th>Submitted</th>
              <th>Status</th>
              <th>Identity</th>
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
                <td data-label="Complaint">
                  <div>
                    <Link
                      className="font-medium text-foreground hover:text-primary"
                      to="/student-dashboard/complaint/$id"
                      params={{ id: c.id }}
                    >
                      {c.title}
                    </Link>
                    <p className="mt-1 text-xs text-muted-foreground">{c.category}</p>
                  </div>
                </td>
                <td
                  data-label="Submitted"
                  className="whitespace-nowrap text-xs text-muted-foreground"
                >
                  {formatDate(c.date)}
                </td>
                <td data-label="Status">
                  <StatusBadge status={c.status} />
                </td>
                <td data-label="Identity" className="text-xs text-muted-foreground">
                  {c.anonymous ? "Anonymous" : "Named"}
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
                ? "No resolved complaints in your history yet."
                : "No complaints match your search or selected status."}
          </p>
        )}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        {filtered.length} of {data.complaints.length} complaints ({counts.pending} active ·{" "}
        {counts.resolved} resolved) · Demo records and your workspace submissions
      </p>
    </main>
  );
}
export function ComplaintDetails({ id }: { id: string }) {
  const { data, setData } = useStudentData();
  const [reason, setReason] = useState("");
  const c = data.complaints.find((c) => c.id === id);
  if (!c)
    return (
      <main>
        <PageHeading
          title="Complaint not found"
          description="This complaint is not in your current demo workspace."
        />
        <Button variant="outline" asChild>
          <Link to="/student-dashboard/track-complaints">
            <ArrowLeft />
            Back to complaints
          </Link>
        </Button>
      </main>
    );
  return (
    <main>
      <Link
        to="/student-dashboard/track-complaints"
        className="mb-6 inline-flex items-center gap-2 text-xs text-muted-foreground"
      >
        <ArrowLeft size={15} />
        Back to complaints
      </Link>
      <PageHeading
        title={c.title}
        description={`${c.id} · ${c.category} · Submitted ${formatDate(c.date)}`}
      />
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <StatusBadge status={c.status} />
        <span className="text-xs text-muted-foreground">
          {c.anonymous ? "Anonymous submission" : "Named submission"}
        </span>
        {c.assignedTo && (
          <span className="text-xs text-muted-foreground">Assigned to {c.assignedTo}</span>
        )}
      </div>
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <section>
          <h2 className="text-lg font-bold">Complaint details</h2>
          <p className="mt-4 whitespace-pre-wrap text-sm leading-8 text-muted-foreground">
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
          {(c.status === "Escalated" || c.escalationReason) && (
            <div className="mt-6 rounded-lg bg-accent p-4 text-accent-foreground">
              <h3 className="text-xs font-bold uppercase tracking-wider">Reason for escalation</h3>
              <p className="mt-2 text-sm leading-7">
                {c.escalationReason ?? "No reason was given by the student."}
              </p>
            </div>
          )}
          <div className="mt-8 border-y border-border py-5">
            <h3 className="text-sm font-bold">
              {c.anonymous ? "Your anonymity status" : "Submission identity"}
            </h3>
            <p className="mt-3 text-sm">
              Student-facing identity: <strong>{complaintIdentity(c, "student")}</strong>
            </p>
            {c.anonymous && (
              <>
                <p className="mt-2 text-xs leading-6 text-muted-foreground">
                  Your name is hidden from other students. The admin/warden can identify you for
                  investigation.
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Your own record · Warden-visible identity: {complaintIdentity(c, "warden")}
                </p>
              </>
            )}
          </div>
          {c.status !== "Resolved" && c.status !== "Escalated" && (
            <div className="mt-6">
              <p className="mb-3 text-xs leading-6 text-muted-foreground">
                Need further attention? Escalate this complaint for warden review in the prototype.
              </p>
              <label htmlFor="escalation-reason" className="mb-2 block text-xs font-medium">
                Reason for escalation <span className="text-muted-foreground">(optional)</span>
              </label>
              <input
                id="escalation-reason"
                className="auth-input mb-3"
                maxLength={300}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Why does this need the warden's attention?"
              />
              <Button
                variant="outline"
                onClick={() =>
                  setData((d) => escalateComplaint(d, c.id, new Date().toISOString(), reason))
                }
              >
                Escalate complaint <ArrowUpRight />
              </Button>
            </div>
          )}
        </section>
        <section className="activity-panel self-start">
          <h2 className="text-lg font-bold">Updates & progress</h2>
          <ol className="progress-timeline mt-6 space-y-5 border-l border-border pl-5">
            {c.updates.map((u, i) => (
              <li key={`${u.date}-${i}`}>
                <p className="text-xs text-muted-foreground">
                  {formatDate(u.date)} · {formatTime(u.date)}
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

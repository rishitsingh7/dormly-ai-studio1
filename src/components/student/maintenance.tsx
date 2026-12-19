import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Search,
  Send,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading, PhotoInput, StatusBadge } from "./common";
import { useStudentData } from "./store";
import {
  addMaintenance,
  maintenanceCategories,
  maintenanceTimeline,
  formatDate,
  formatTime,
  statuses,
  type Attachment,
} from "@/lib/student-data";
export function MaintenancePage() {
  const { data, setData, ready } = useStudentData();
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [attachment, setAttachment] = useState<Attachment>();
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  return (
    <main>
      <PageHeading
        title="Maintenance requests"
        description="From a leaky tap to a broken light, let’s make room for quick fixes."
      />
      <div className="grid gap-10 xl:grid-cols-2">
        <section>
          <h2 className="mb-5 text-lg font-bold">Raise a request</h2>
          <form
            noValidate
            className="student-form workspace-panel"
            onSubmit={(event) => {
              event.preventDefault();
              setMessage("");
              if (!ready) {
                setError("Demo records are still loading. Please try again in a moment.");
                return;
              }
              if (!category || !description.trim()) {
                setError("Please choose a category and describe the maintenance issue.");
                return;
              }
              setData((d) =>
                addMaintenance(
                  d,
                  {
                    category,
                    description: description.trim(),
                    ...(attachment ? { attachment } : {}),
                  },
                  new Date().toISOString(),
                ),
              );
              setCategory("");
              setDescription("");
              setAttachment(undefined);
              setError("");
              setMessage("Maintenance request submitted in your demo workspace.");
              const input = document.getElementById("photo");
              if (input instanceof HTMLInputElement) input.value = "";
            }}
          >
            <div className="form-intro">
              <h2>Repair details</h2>
              <p>
                Fields marked with * are required. Choose a category for physical repairs,
                equipment, or infrastructure issues to route your request to the right team.
              </p>
            </div>
            <label htmlFor="maintenance-category">
              Category
              <span aria-hidden="true" className="required-marker">
                *
              </span>
              <select
                id="maintenance-category"
                aria-label="Category"
                className="auth-input mt-2"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Choose a category</option>
                {maintenanceCategories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label htmlFor="maintenance-description">
              Description
              <span aria-hidden="true" className="required-marker">
                *
              </span>
              <textarea
                id="maintenance-description"
                className="auth-input mt-2"
                maxLength={3000}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the issue and where to find it."
              />
            </label>
            <PhotoInput attachment={attachment} onChange={setAttachment} />
            {error && (
              <p role="alert" className="feedback feedback-error">
                <AlertCircle />
                <span>{error}</span>
              </p>
            )}
            <div className="flex flex-wrap gap-3">
              <Button type="submit" disabled={!ready}>
                <Send />
                {ready ? "Submit maintenance request" : "Loading…"}
              </Button>
              <Button asChild variant="outline">
                <Link to="/student-dashboard/track-maintenance">Track my requests</Link>
              </Button>
            </div>
            <p className="text-xs leading-6 text-muted-foreground">
              Prototype only. This request appears in the Admin/Warden demo, not with a real
              maintenance team.
            </p>
            {message && (
              <p role="status" className="feedback feedback-success">
                <CheckCircle2 />
                <span>{message}</span>
              </p>
            )}
          </form>
        </section>
        <section>
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold">My maintenance requests</h2>
            <Link
              to="/student-dashboard/track-maintenance"
              className="text-xs font-semibold text-primary hover:underline"
            >
              Track all →
            </Link>
          </div>
          <div className="space-y-4">
            {data.maintenance.length === 0 && (
              <p className="empty-state">
                <Wrench />
                No maintenance requests yet. Use the form to report a repair issue.
              </p>
            )}
            {data.maintenance.map((m) => (
              <article key={m.id} className="rounded-lg border border-border bg-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to="/student-dashboard/maintenance-request/$id"
                    params={{ id: m.id }}
                    className="text-sm font-semibold text-foreground hover:text-primary"
                  >
                    {m.category}
                  </Link>
                  <StatusBadge status={m.status} />
                </div>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
                  {m.description}
                </p>
                <p className="mt-4 text-xs text-muted-foreground">
                  {m.id} · {formatDate(m.date)}
                  {m.assignedTo ? ` · Assigned to ${m.assignedTo}` : ""}
                </p>
                {m.remarks.length > 0 && (
                  <ul
                    className="mt-4 space-y-2 border-l border-border pl-4"
                    aria-label="Warden updates"
                  >
                    {m.remarks.map((r, i) => (
                      <li key={`${r.date}-${i}`} className="text-xs leading-6">
                        {r.text}
                        <span className="text-muted-foreground"> · {formatDate(r.date)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {m.attachment && (
                  <img
                    src={m.attachment.url}
                    alt={`Photo for ${m.category} request`}
                    className="mt-4 max-h-48 rounded object-contain"
                  />
                )}
                <div className="mt-4">
                  <Link
                    to="/student-dashboard/maintenance-request/$id"
                    params={{ id: m.id }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    View details & timeline <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
export function TrackMaintenance() {
  const { data } = useStudentData();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const query = search.trim().toLowerCase();
  const filtered = data.maintenance.filter(
    (m) =>
      (status === "All" || m.status === status) &&
      (!query ||
        `${m.id} ${m.category} ${m.description} ${m.assignedTo ?? ""} ${m.remarks.map((r) => r.text).join(" ")}`
          .toLowerCase()
          .includes(query)),
  );
  return (
    <main>
      <PageHeading
        title="Track maintenance requests"
        description="Follow your repair requests from submission through assignment and completion."
      />
      <div className="mb-6 flex flex-wrap justify-between gap-4">
        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <Search size={17} className="absolute left-3 top-3.5 text-muted-foreground" />
            <input
              className="auth-input pl-10"
              aria-label="Search maintenance requests"
              placeholder="Search ID, category, or issue"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            aria-label="Filter maintenance status"
            className="auth-input w-auto"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>All</option>
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <Button asChild>
          <Link to="/student-dashboard/maintenance">
            New request <ArrowUpRight />
          </Link>
        </Button>
      </div>
      <div className="table-container overflow-x-auto rounded-lg border border-border bg-card">
        <table className="student-table">
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Request</th>
              <th>Submitted</th>
              <th>Assigned to</th>
              <th>Status</th>
              <th>Latest remark</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((m) => {
              const latestRemark = m.remarks.at(-1);
              return (
                <tr key={m.id}>
                  <td
                    data-label="Request ID"
                    className="whitespace-nowrap text-xs text-muted-foreground"
                  >
                    {m.id}
                  </td>
                  <td data-label="Request" className="min-w-60">
                    <div>
                      <Link
                        className="font-medium text-foreground hover:text-primary"
                        to="/student-dashboard/maintenance-request/$id"
                        params={{ id: m.id }}
                      >
                        {m.category}
                      </Link>
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">
                        {m.description}
                      </p>
                    </div>
                  </td>
                  <td
                    data-label="Submitted"
                    className="whitespace-nowrap text-xs text-muted-foreground"
                  >
                    {formatDate(m.date)}
                  </td>
                  <td
                    data-label="Assigned to"
                    className="whitespace-nowrap text-xs text-muted-foreground"
                  >
                    {m.assignedTo ?? "Not assigned"}
                  </td>
                  <td data-label="Status">
                    <StatusBadge status={m.status} />
                  </td>
                  <td data-label="Latest remark" className="min-w-48 text-xs text-muted-foreground">
                    {latestRemark ? (
                      <div>
                        <p className="line-clamp-2 text-foreground">{latestRemark.text}</p>
                        <p className="mt-1 text-[11px] text-muted-foreground">
                          {formatDate(latestRemark.date)}
                        </p>
                      </div>
                    ) : (
                      "No remarks yet"
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="empty-state border-0">
            {data.maintenance.length === 0 ? <Wrench /> : <Search />}
            {data.maintenance.length === 0
              ? "You have not submitted any maintenance requests yet."
              : "No maintenance requests match your search or selected status."}
          </p>
        )}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        {filtered.length} of {data.maintenance.length} maintenance requests · Demo records and your
        workspace submissions
      </p>
    </main>
  );
}
export function MaintenanceDetails({ id }: { id: string }) {
  const { data } = useStudentData();
  const m = data.maintenance.find((item) => item.id === id);
  if (!m)
    return (
      <main>
        <PageHeading
          title="Maintenance request not found"
          description="This maintenance request is not in your current demo workspace."
        />
        <Button variant="outline" asChild>
          <Link to="/student-dashboard/track-maintenance">
            <ArrowLeft />
            Back to maintenance tracker
          </Link>
        </Button>
      </main>
    );
  const timeline = maintenanceTimeline(m);
  return (
    <main>
      <Link
        to="/student-dashboard/track-maintenance"
        className="mb-6 inline-flex items-center gap-2 text-xs text-muted-foreground"
      >
        <ArrowLeft size={15} />
        Back to maintenance tracker
      </Link>
      <PageHeading
        title={`${m.category} request`}
        description={`${m.id} · Submitted ${formatDate(m.date)}`}
      />
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <StatusBadge status={m.status} />
        <span className="text-xs text-muted-foreground">
          {m.assignedTo ? `Assigned to ${m.assignedTo}` : "Not assigned yet"}
        </span>
      </div>
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <section>
          <h2 className="text-lg font-bold">Request details</h2>
          <p className="mt-4 whitespace-pre-wrap text-sm leading-8 text-muted-foreground">
            {m.description}
          </p>
          {m.attachment && (
            <figure className="mt-6">
              <img
                src={m.attachment.url}
                alt={`Photo attached to ${m.category} request`}
                className="max-h-80 max-w-full rounded-lg object-contain"
              />
              <figcaption className="mt-2 break-all text-xs text-muted-foreground">
                {m.attachment.name}
              </figcaption>
            </figure>
          )}
          <div className="mt-8 border-y border-border py-5">
            <h3 className="text-sm font-bold">Request summary</h3>
            <dl className="mt-4 grid gap-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Request ID</dt>
                <dd className="mt-1 font-medium text-foreground">{m.id}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Category</dt>
                <dd className="mt-1 font-medium text-foreground">{m.category}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Submitted</dt>
                <dd className="mt-1 font-medium text-foreground">
                  {formatDate(m.date)} · {formatTime(m.date)}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Assigned team</dt>
                <dd className="mt-1 font-medium text-foreground">
                  {m.assignedTo ?? "Not assigned yet"}
                </dd>
              </div>
            </dl>
          </div>
        </section>
        <section className="activity-panel self-start">
          <h2 className="text-lg font-bold">Updates & progress</h2>
          <ol className="progress-timeline mt-6 space-y-5 border-l border-border pl-5">
            {timeline.map((u, i) => (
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

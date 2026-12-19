import { useState } from "react";
import { Wrench } from "lucide-react";
import { usePrototypeData } from "@/components/dormly/prototype-store";
import { PageHeading, StatusBadge } from "@/components/student/common";
import { ManagePanel } from "./manage-panel";
import { findStudent, formatDate, manageMaintenance, statuses } from "@/lib/student-data";
export function AdminMaintenance() {
  const { data, setData } = usePrototypeData();
  const [status, setStatus] = useState("All");
  const filtered = data.maintenance.filter((m) => status === "All" || m.status === status);
  return (
    <main>
      <PageHeading
        eyebrow="DORMLY · ADMIN / WARDEN"
        title="Maintenance management"
        description="Repair requests from students. Assign them, track progress and leave remarks."
      />
      <div className="mb-6 flex flex-wrap items-center gap-4">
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
        <p className="text-xs text-muted-foreground">
          {filtered.length} of {data.maintenance.length} requests
        </p>
      </div>
      {filtered.length === 0 && (
        <p className="empty-state">
          <Wrench />
          {data.maintenance.length === 0
            ? "No maintenance requests have been submitted yet."
            : "No maintenance requests with this status."}
        </p>
      )}
      <div className="space-y-6">
        {filtered.map((m) => {
          const s = findStudent(m.studentId);
          return (
            <article key={m.id} className="rounded-lg border border-border bg-card p-5 md:p-6">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <h2 className="text-base font-bold">{m.category}</h2>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {m.id} · {formatDate(m.date)}
                  </p>
                </div>
                <StatusBadge status={m.status} />
              </div>
              <div className="mt-5 grid gap-6 lg:grid-cols-2">
                <div className="min-w-0">
                  <p className="whitespace-pre-wrap break-words text-sm leading-7 text-muted-foreground">
                    {m.description}
                  </p>
                  <dl className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="text-muted-foreground">Student</dt>
                      <dd className="mt-1 font-medium">{m.studentName}</dd>
                      <dd className="mt-1 break-words text-muted-foreground">
                        {s ? `Room ${s.room} · ${s.email}` : m.studentId}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Assigned to</dt>
                      <dd className="mt-1 font-medium">{m.assignedTo ?? "Not assigned yet"}</dd>
                    </div>
                  </dl>
                  {m.attachment && (
                    <img
                      src={m.attachment.url}
                      alt={`Photo for ${m.category} request`}
                      className="mt-4 max-h-48 max-w-full rounded object-contain"
                    />
                  )}
                  {m.remarks.length > 0 && (
                    <ul className="mt-5 space-y-2 border-l border-border pl-4">
                      {m.remarks.map((r, i) => (
                        <li key={`${r.date}-${i}`} className="text-xs leading-6">
                          {r.text}
                          <span className="text-muted-foreground"> · {formatDate(r.date)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <ManagePanel
                  recordId={m.id}
                  status={m.status}
                  assignedTo={m.assignedTo}
                  messageLabel="Remark for the student"
                  messagePlaceholder="For example: the technician will visit tomorrow morning."
                  onSave={(change) =>
                    setData((d) => manageMaintenance(d, m.id, change, new Date().toISOString()))
                  }
                />
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}

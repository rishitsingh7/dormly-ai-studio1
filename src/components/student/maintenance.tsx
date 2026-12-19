import { useState } from "react";
import { AlertCircle, CheckCircle2, Send, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading, PhotoInput, StatusBadge } from "./common";
import { useStudentData } from "./store";
import {
  addMaintenance,
  maintenanceCategories,
  formatDate,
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
              <p>Fields marked with * are required to route your request to the right team.</p>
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
            <Button type="submit" disabled={!ready} className="justify-self-start">
              <Send />
              {ready ? "Submit maintenance request" : "Loading…"}
            </Button>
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
          <h2 className="mb-5 text-lg font-bold">My maintenance requests</h2>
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
                  <h3 className="text-sm font-semibold">{m.category}</h3>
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
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

import { useEffect, useId, useState } from "react";
import { CheckCircle2, Info, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authorities, statuses, type AdminChange, type Status } from "@/lib/student-data";

// Shared by complaints and maintenance: assign, change status, and write a note the student sees.
export function ManagePanel({
  recordId,
  status,
  assignedTo,
  messageLabel,
  messagePlaceholder,
  onSave,
}: {
  recordId: string;
  status: Status;
  assignedTo: string | undefined;
  messageLabel: string;
  messagePlaceholder: string;
  onSave: (change: AdminChange) => void;
}) {
  const uid = useId();
  const [nextStatus, setNextStatus] = useState<Status>(status);
  const [assignee, setAssignee] = useState(assignedTo ?? "");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState<{ text: string; tone: "success" | "neutral" }>();
  useEffect(() => setNextStatus(status), [status]);
  useEffect(() => setAssignee(assignedTo ?? ""), [assignedTo]);
  return (
    <form
      className="student-form rounded-lg border border-border bg-muted/40 p-5"
      aria-label={`Manage ${recordId}`}
      onSubmit={(event) => {
        event.preventDefault();
        const change: AdminChange = {
          ...(nextStatus !== status ? { status: nextStatus } : {}),
          ...(assignee !== (assignedTo ?? "") ? { assignedTo: assignee } : {}),
          ...(message.trim() ? { message: message.trim() } : {}),
        };
        if (Object.keys(change).length === 0) {
          setNotice({
            text: "Nothing to save yet. Change the assignment or status, or write a message.",
            tone: "neutral",
          });
          return;
        }
        onSave(change);
        setMessage("");
        setNotice({ text: "Saved. The student can see this update.", tone: "success" });
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label htmlFor={`${uid}-assign`}>
          Assign to
          <select
            id={`${uid}-assign`}
            className="auth-input mt-2"
            value={assignee}
            onChange={(e) => setAssignee(e.target.value)}
          >
            <option value="">Not assigned</option>
            {authorities.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </label>
        <label htmlFor={`${uid}-status`}>
          Status
          <select
            id={`${uid}-status`}
            className="auth-input mt-2"
            value={nextStatus}
            onChange={(e) => {
              const picked = statuses.find((s) => s === e.target.value);
              if (picked) setNextStatus(picked);
            }}
          >
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>
      <label htmlFor={`${uid}-message`}>
        {messageLabel}
        <textarea
          id={`${uid}-message`}
          className="auth-input manage-textarea mt-2"
          maxLength={1000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={messagePlaceholder}
        />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit">
          <Save /> Save update
        </Button>
        {notice && (
          <p
            role="status"
            className={`feedback ${notice.tone === "success" ? "feedback-success" : "feedback-neutral"}`}
          >
            {notice.tone === "success" ? <CheckCircle2 /> : <Info />}
            <span>{notice.text}</span>
          </p>
        )}
      </div>
    </form>
  );
}

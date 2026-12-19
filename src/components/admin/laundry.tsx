import { useEffect, useState } from "react";
import { Check, RotateCcw, WashingMachine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrototypeData } from "@/components/dormly/prototype-store";
import { PageHeading } from "@/components/student/common";
import {
  findStudent,
  formatDate,
  formatTime,
  machineAvailable,
  setLaundryCollected,
} from "@/lib/student-data";
export function AdminLaundry() {
  const { data, setData } = usePrototypeData();
  const [now, setNow] = useState<Date>();
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);
  const active = data.laundry.filter((l) => !l.collected);
  return (
    <main>
      <PageHeading
        eyebrow="DORMLY · ADMIN / WARDEN"
        title="Laundry management"
        description="Who is using which machine, when each cycle ends, and what is waiting to be collected."
      />
      <section aria-label="Machines" className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((machine) => {
          const session = active.find((l) => l.machine === machine);
          return (
            <article key={machine} className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-center justify-between gap-2">
                <WashingMachine size={24} className="text-sage-foreground" />
                <span
                  className={`rounded-full px-2 py-1 text-[10px] font-semibold ${session ? "bg-gold text-gold-foreground" : "bg-sage text-sage-foreground"}`}
                >
                  {session ? "In use" : "Available"}
                </span>
              </div>
              <h2 className="mt-4 text-base font-bold">
                Machine {machine.toString().padStart(2, "0")}
              </h2>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                {session
                  ? `${session.studentName} · ends ${formatTime(session.end)}`
                  : "No active session."}
              </p>
            </article>
          );
        })}
      </section>
      <h2 className="mb-4 text-lg font-bold">
        Registered sessions{" "}
        <span className="text-sm font-normal text-muted-foreground">· {active.length} active</span>
      </h2>
      <div className="table-container overflow-x-auto rounded-lg border border-border bg-card">
        <table className="student-table">
          <thead>
            <tr>
              <th>Session</th>
              <th>Machine</th>
              <th>Student</th>
              <th>Start time</th>
              <th>Expected completion</th>
              <th>Collection status</th>
              <th>Update</th>
            </tr>
          </thead>
          <tbody>
            {data.laundry.map((l) => {
              const ready = Boolean(now && now >= new Date(l.end));
              const canReopen = machineAvailable(data, l.machine);
              return (
                <tr key={l.id}>
                  <td
                    data-label="Session"
                    className="whitespace-nowrap text-xs text-muted-foreground"
                  >
                    {l.id}
                  </td>
                  <td data-label="Machine" className="whitespace-nowrap font-medium">
                    Machine {l.machine}
                  </td>
                  <td data-label="Student" className="whitespace-nowrap">
                    <div>
                      <p>{l.studentName}</p>
                      <p className="text-xs text-muted-foreground">
                        {findStudent(l.studentId)?.room ?? l.studentId}
                      </p>
                    </div>
                  </td>
                  <td
                    data-label="Start time"
                    className="whitespace-nowrap text-xs text-muted-foreground"
                  >
                    {formatDate(l.start)} · {formatTime(l.start)}
                  </td>
                  <td
                    data-label="Completion"
                    className="whitespace-nowrap text-xs text-muted-foreground"
                  >
                    {formatTime(l.end)}
                  </td>
                  <td data-label="Collection">
                    <span
                      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${l.collected ? "bg-sage text-sage-foreground" : ready ? "bg-accent text-accent-foreground" : "bg-blue text-blue-foreground"}`}
                    >
                      {l.collected
                        ? "Collected"
                        : ready
                          ? "Awaiting collection"
                          : "Washing in progress"}
                    </span>
                  </td>
                  <td data-label="Update">
                    {l.collected ? (
                      <Button
                        size="sm"
                        variant="ghost"
                        disabled={!canReopen}
                        title={canReopen ? undefined : "This machine has been reserved again."}
                        aria-label={`Mark ${l.id} as not collected`}
                        onClick={() =>
                          setData((d) =>
                            setLaundryCollected(d, l.id, false, new Date().toISOString()),
                          )
                        }
                      >
                        <RotateCcw /> Mark not collected
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        aria-label={`Mark ${l.id} as collected`}
                        onClick={() =>
                          setData((d) =>
                            setLaundryCollected(d, l.id, true, new Date().toISOString()),
                          )
                        }
                      >
                        <Check /> Mark collected
                      </Button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs leading-6 text-muted-foreground">
        Marking a session collected frees the machine for students straight away. Demo sessions
        only; no real machine is controlled.
      </p>
    </main>
  );
}

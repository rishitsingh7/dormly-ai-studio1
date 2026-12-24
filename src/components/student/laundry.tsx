import { useEffect, useState } from "react";
import { WashingMachine, Clock3, Bell, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "./common";
import { useStudentData } from "./store";
import {
  addLaundry,
  collectLaundry,
  laundryMachines,
  machineAvailable,
  student,
  visibleLaundrySessions,
  formatDate,
  formatTime,
} from "@/lib/student-data";
export function LaundryPage() {
  const { all, setData } = useStudentData();
  const [selected, setSelected] = useState<number>();
  const [message, setMessage] = useState("");
  const [now, setNow] = useState<Date>();
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);
  const sessions = visibleLaundrySessions(all, student.studentId);
  const activeCount = all.laundry.filter((l) => !l.collected).length;
  return (
    <main>
      <PageHeading
        title="Smart laundry"
        description="Less waiting. More living. Find your machine and plan your laundry day."
      />
      <div className="mb-8 flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span>Ground floor · Laundry room</span>
        <span>Standard cycle: 45 minutes</span>
        <span>Machine stays reserved until collection</span>
      </div>
      <section>
        <h2 className="mb-4 text-lg font-bold">Choose a washing machine</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {laundryMachines.map((machine) => {
            const available = machineAvailable(all, machine);
            const session = all.laundry.find((l) => l.machine === machine && !l.collected);
            return (
              <article
                key={machine}
                className={`rounded-lg border bg-card p-5 ${selected === machine ? "border-primary" : "border-border"}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <WashingMachine size={27} className="text-sage-foreground" />
                  <span
                    className={`rounded-full px-2 py-1 text-[10px] font-semibold ${available ? "bg-sage text-sage-foreground" : "bg-gold text-gold-foreground"}`}
                  >
                    {available ? "Available" : "Reserved"}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-bold">
                  Machine {machine.toString().padStart(2, "0")}
                </h3>
                <p className="mt-2 min-h-10 text-xs leading-5 text-muted-foreground">
                  {available
                    ? "Ready for your next load."
                    : `Expected completion ${session ? formatTime(session.end) : "—"}`}
                </p>
                <Button
                  variant={selected === machine ? "role" : "outline"}
                  disabled={!available}
                  aria-pressed={selected === machine}
                  className="mt-4 w-full"
                  onClick={() => {
                    setSelected(machine);
                    setMessage("");
                  }}
                >
                  {selected === machine ? "Selected" : "Select machine"}
                </Button>
              </article>
            );
          })}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <Button
            disabled={!selected}
            onClick={() => {
              if (!selected) return;
              if (!machineAvailable(all, selected)) {
                setMessage("This machine is no longer available. Choose another.");
                return;
              }
              const start = new Date().toISOString();
              setData((d) => addLaundry(d, selected, start));
              setMessage(
                `Laundry session registered for Machine ${selected}. Your 45-minute cycle starts now.`,
              );
              setSelected(undefined);
            }}
          >
            Register laundry session <Clock3 />
          </Button>
          <p className="text-xs text-muted-foreground">
            Demo booking only. No real machine is activated.
          </p>
        </div>
        {message && (
          <p role="status" className="feedback feedback-success mt-4">
            <Check />
            <span>{message}</span>
          </p>
        )}
      </section>
      <section className="mt-10">
        <h2 className="mb-4 text-lg font-bold">
          Laundry sessions{" "}
          <span className="text-sm font-normal text-muted-foreground">· {activeCount} active</span>
        </h2>
        <div className="space-y-4">
          {sessions.length === 0 && (
            <p className="empty-state">
              <WashingMachine />
              No laundry sessions yet. Select an available machine above to get started.
            </p>
          )}
          {sessions.map((l) => {
            const isOwn = l.studentId === student.studentId;
            const ready = Boolean(now && now >= new Date(l.end));
            return (
              <article key={l.id} className="rounded-lg border border-border bg-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="flex items-center gap-2 text-sm font-semibold">
                    <WashingMachine size={18} />
                    Machine {l.machine}{" "}
                    <span className="text-xs font-normal text-muted-foreground">{l.id}</span>
                  </h3>
                  <span
                    className={`rounded-full px-3 py-1 text-xs ${l.collected ? "bg-sage text-sage-foreground" : ready ? "bg-accent text-accent-foreground" : "bg-blue text-blue-foreground"}`}
                  >
                    {l.collected ? "Collected" : ready ? "Ready for collection" : "Washing"}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-xs text-muted-foreground">
                  <span>{isOwn ? "Your reservation" : "Reserved by another resident"}</span>
                  <span>{formatDate(l.start)}</span>
                  <span>Started: {formatTime(l.start)}</span>
                  <span>Expected completion: {formatTime(l.end)}</span>
                </div>
                {isOwn && !l.collected && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                    <label className="flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        checked={l.reminder}
                        onChange={(e) =>
                          setData((d) => ({
                            ...d,
                            laundry: d.laundry.map((item) =>
                              item.id === l.id ? { ...item, reminder: e.target.checked } : item,
                            ),
                          }))
                        }
                      />
                      <Bell size={14} />
                      Collection reminder
                    </label>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={!ready}
                      onClick={() =>
                        setData((d) => collectLaundry(d, l.id, new Date().toISOString()))
                      }
                    >
                      <Check />
                      Mark as collected
                    </Button>
                  </div>
                )}
                {isOwn && !l.collected && l.reminder && (
                  <p className="mt-4 text-xs leading-6 text-muted-foreground">
                    {ready
                      ? "Reminder: your laundry is ready. Collect it to free the machine."
                      : "A collection reminder will appear here when the expected cycle ends."}
                  </p>
                )}
                {!isOwn && (
                  <p className="mt-4 text-xs leading-6 text-muted-foreground">
                    {ready
                      ? "Waiting for collection. This machine will become available once collected."
                      : "Currently in use by another resident. This machine will become available once collected."}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

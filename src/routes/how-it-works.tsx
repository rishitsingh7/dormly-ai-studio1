import { createFileRoute, Link } from "@tanstack/react-router";
import { GraduationCap, Building2, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageHead(
      "A connected community",
      "Explore the Student and Admin/Warden demo experiences built into DORMLY.",
    ),
  component: HowItWorks,
});
function HowItWorks() {
  return (
    <main className="page-container min-h-[70vh] py-16">
      <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary">
        BETTER, TOGETHER
      </p>
      <h1 className="section-heading">Different roles. A shared home.</h1>
      <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground">
        DORMLY connects the people who live in a hostel with the people who care for it—using one
        shared set of browser-saved demo records across both workspaces.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {(
          [
            {
              role: "student",
              title: "I’m a student",
              icon: GraduationCap,
              tone: "bg-sage text-sage-foreground",
              intro: "Your everyday hostel life, with a little more peace of mind.",
              points: [
                "Raise concerns and maintenance requests",
                "Plan laundry around your day",
                "Follow complaint progress",
                "Speak up through an anonymous channel",
              ],
            },
            {
              role: "admin",
              title: "I’m an admin / warden",
              icon: Building2,
              tone: "bg-blue text-blue-foreground",
              intro: "A clearer view of your community and the care it needs.",
              points: [
                "Organize and respond to student complaints",
                "Coordinate laundry and maintenance",
                "Keep students informed of progress",
                "Review sensitive concerns and escalations",
              ],
            },
          ] as const
        ).map((item) => (
          <article className="rounded-lg border border-border bg-card p-8" key={item.role}>
            <span
              className={`mb-6 flex size-13 items-center justify-center rounded-lg ${item.tone}`}
            >
              <item.icon size={28} />
            </span>
            <h2 className="text-2xl font-bold">{item.title}</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.intro}</p>
            <ul className="my-7 space-y-4">
              {item.points.map((point) => (
                <li className="flex gap-3 text-sm" key={point}>
                  <Check size={17} className="shrink-0 text-sage-foreground" />
                  {point}
                </li>
              ))}
            </ul>
            <Button variant="outline" asChild>
              <Link to="/register" search={{ role: item.role }}>
                View {item.role === "student" ? "student" : "admin"} demo account <ArrowRight />
              </Link>
            </Button>
          </article>
        ))}
      </div>
      <p className="mt-7 text-sm text-muted-foreground">
        Both workspaces are live in this browser-based prototype with preset demo accounts. Real
        account registration and backend services are not connected.
      </p>
    </main>
  );
}

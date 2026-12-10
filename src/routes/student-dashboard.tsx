import { createFileRoute, redirect } from "@tanstack/react-router";
import { DemoDestination } from "@/components/dormly/demo-destination";
import { demoAccessDestination } from "@/lib/demo-auth";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/student-dashboard")({
  beforeLoad: ({ context }) => {
    const session = context.demoAuth.getSession();
    const destination = demoAccessDestination(session, "student");
    if (destination) throw redirect({ to: destination, replace: true });
    if (!session) throw redirect({ to: "/login", replace: true });
    return { demoSession: session };
  },
  head: () =>
    pageHead(
      "Student demo destination",
      "DORMLY student demo login destination. This prototype does not include dashboard features.",
    ),
  component: StudentDestination,
});
function StudentDestination() {
  const { demoSession } = Route.useRouteContext();
  return <DemoDestination session={demoSession} />;
}

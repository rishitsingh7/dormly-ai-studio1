import { createFileRoute, redirect } from "@tanstack/react-router";
import { DemoDestination } from "@/components/dormly/demo-destination";
import { demoAccessDestination } from "@/lib/demo-auth";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/admin-dashboard")({
  beforeLoad: ({ context }) => {
    const session = context.demoAuth.getSession();
    const destination = demoAccessDestination(session, "admin");
    if (destination) throw redirect({ to: destination, replace: true });
    if (!session) throw redirect({ to: "/login", replace: true });
    return { demoSession: session };
  },
  head: () =>
    pageHead(
      "Admin demo destination",
      "DORMLY admin and warden demo login destination. This prototype does not include dashboard features.",
    ),
  component: AdminDestination,
});
function AdminDestination() {
  const { demoSession } = Route.useRouteContext();
  return <DemoDestination session={demoSession} />;
}

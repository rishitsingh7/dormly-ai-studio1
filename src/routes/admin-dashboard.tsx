import { createFileRoute, redirect } from "@tanstack/react-router";
import { AdminLayout } from "@/components/admin/layout";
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
      "Admin workspace",
      "DORMLY admin and warden prototype for managing complaints, maintenance requests, laundry sessions, and students.",
    ),
  component: AdminDestination,
});
function AdminDestination() {
  return <AdminLayout />;
}

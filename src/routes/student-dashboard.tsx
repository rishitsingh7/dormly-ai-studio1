import { createFileRoute, redirect } from "@tanstack/react-router";
import { StudentLayout } from "@/components/student/layout";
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
      "Student workspace",
      "DORMLY student prototype for complaints, laundry, maintenance requests, and profile information.",
    ),
  component: StudentDestination,
});
function StudentDestination() {
  return <StudentLayout />;
}

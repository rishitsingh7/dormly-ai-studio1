import { createFileRoute } from "@tanstack/react-router";
import { StudentHome } from "@/components/student/home";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/student-dashboard/")({
  head: () =>
    pageHead(
      "Student Dashboard",
      "Your DORMLY student workspace for hostel complaints, laundry, maintenance, and recent activity.",
    ),
  component: StudentHome,
});

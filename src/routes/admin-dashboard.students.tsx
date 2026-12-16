import { createFileRoute } from "@tanstack/react-router";
import { AdminStudents } from "@/components/admin/students";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/admin-dashboard/students")({
  head: () =>
    pageHead(
      "Student management",
      "Demonstration students and their hostel information in the DORMLY admin demo.",
    ),
  component: AdminStudents,
});

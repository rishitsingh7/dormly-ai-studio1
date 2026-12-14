import { createFileRoute } from "@tanstack/react-router";
import { ComplaintForm } from "@/components/student/complaints";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/student-dashboard/complaints")({
  head: () =>
    pageHead(
      "Submit a complaint",
      "Submit named or anonymous hostel complaints in the DORMLY student prototype.",
    ),
  component: ComplaintForm,
});

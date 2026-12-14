import { createFileRoute } from "@tanstack/react-router";
import { MaintenancePage } from "@/components/student/maintenance";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/student-dashboard/maintenance")({
  head: () =>
    pageHead(
      "Maintenance requests",
      "Submit and track maintenance requests in your DORMLY student workspace.",
    ),
  component: MaintenancePage,
});

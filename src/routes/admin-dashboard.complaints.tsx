import { createFileRoute } from "@tanstack/react-router";
import { AdminComplaints } from "@/components/admin/complaints";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/admin-dashboard/complaints")({
  head: () =>
    pageHead(
      "Complaint management",
      "View, assign, update, and respond to student complaints in the DORMLY admin demo.",
    ),
  component: AdminComplaints,
});

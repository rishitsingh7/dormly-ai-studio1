import { createFileRoute } from "@tanstack/react-router";
import { AdminMaintenance } from "@/components/admin/maintenance";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/admin-dashboard/maintenance")({
  head: () =>
    pageHead(
      "Maintenance management",
      "Assign and update student maintenance requests in the DORMLY admin demo.",
    ),
  component: AdminMaintenance,
});

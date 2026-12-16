import { createFileRoute } from "@tanstack/react-router";
import { AdminEscalated } from "@/components/admin/complaints";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/admin-dashboard/escalated")({
  head: () =>
    pageHead(
      "Escalated complaints",
      "Review and respond to complaints students have escalated in the DORMLY admin demo.",
    ),
  component: AdminEscalated,
});

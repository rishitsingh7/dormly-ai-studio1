import { createFileRoute } from "@tanstack/react-router";
import { AdminComplaintDetails } from "@/components/admin/complaints";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/admin-dashboard/complaint/$id")({
  head: () =>
    pageHead(
      "Manage complaint",
      "Review a student complaint, assign it, update its status, and respond in the DORMLY admin demo.",
    ),
  component: Details,
});
function Details() {
  const { id } = Route.useParams();
  return <AdminComplaintDetails id={id} />;
}

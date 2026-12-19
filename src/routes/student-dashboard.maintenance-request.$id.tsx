import { createFileRoute } from "@tanstack/react-router";
import { MaintenanceDetails } from "@/components/student/maintenance";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/student-dashboard/maintenance-request/$id")({
  head: () =>
    pageHead(
      "Maintenance request details",
      "View your DORMLY maintenance request details, status timeline, and warden remarks.",
    ),
  component: Details,
});
function Details() {
  const { id } = Route.useParams();
  return <MaintenanceDetails id={id} />;
}

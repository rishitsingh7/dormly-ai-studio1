import { createFileRoute } from "@tanstack/react-router";
import { ComplaintDetails } from "@/components/student/complaints";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/student-dashboard/complaint/$id")({
  head: () =>
    pageHead(
      "Complaint details and updates",
      "View your DORMLY complaint details, anonymity status, and resolution updates.",
    ),
  component: Details,
});
function Details() {
  const { id } = Route.useParams();
  return <ComplaintDetails id={id} />;
}

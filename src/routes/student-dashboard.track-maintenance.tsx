import { createFileRoute } from "@tanstack/react-router";
import { TrackMaintenance } from "@/components/student/maintenance";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/student-dashboard/track-maintenance")({
  head: () =>
    pageHead(
      "Track maintenance requests",
      "Follow DORMLY maintenance request status, assignments, and warden remarks in your student workspace.",
    ),
  component: TrackMaintenance,
});

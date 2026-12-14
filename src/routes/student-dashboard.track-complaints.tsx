import { createFileRoute } from "@tanstack/react-router";
import { TrackComplaints } from "@/components/student/complaints";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/student-dashboard/track-complaints")({
  head: () =>
    pageHead(
      "Track complaints",
      "Follow DORMLY complaint status and updates in your student workspace.",
    ),
  component: TrackComplaints,
});

import { createFileRoute } from "@tanstack/react-router";
import { LaundryPage } from "@/components/student/laundry";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/student-dashboard/laundry")({
  head: () =>
    pageHead(
      "Smart laundry",
      "Choose a laundry machine, register a demo cycle, and track collection.",
    ),
  component: LaundryPage,
});

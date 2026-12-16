import { createFileRoute } from "@tanstack/react-router";
import { AdminLaundry } from "@/components/admin/laundry";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/admin-dashboard/laundry")({
  head: () =>
    pageHead(
      "Laundry management",
      "Monitor laundry sessions and collection status in the DORMLY admin demo.",
    ),
  component: AdminLaundry,
});

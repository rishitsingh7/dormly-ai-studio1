import { createFileRoute } from "@tanstack/react-router";
import { AdminHome } from "@/components/admin/home";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/admin-dashboard/")({
  head: () =>
    pageHead(
      "Admin dashboard",
      "Overview of hostel complaints, maintenance requests, and laundry sessions in the DORMLY admin demo.",
    ),
  component: AdminHome,
});

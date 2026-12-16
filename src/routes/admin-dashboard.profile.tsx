import { createFileRoute } from "@tanstack/react-router";
import { AdminProfile } from "@/components/admin/profile";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/admin-dashboard/profile")({
  head: () => pageHead("Admin profile", "View the DORMLY demo admin and warden profile."),
  component: AdminProfile,
});

import { createFileRoute } from "@tanstack/react-router";
import { StudentProfile } from "@/components/student/profile";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/student-dashboard/profile")({
  head: () =>
    pageHead("My student profile", "View your DORMLY demo student profile and hostel information."),
  component: StudentProfile,
});

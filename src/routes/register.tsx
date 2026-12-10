import { createFileRoute } from "@tanstack/react-router";
import { AuthScreen } from "@/components/dormly/auth-screen";
import { pageHead, roleSearch } from "@/lib/dormly";
export const Route = createFileRoute("/register")({
  validateSearch: roleSearch,
  head: () =>
    pageHead(
      "Find your place",
      "Explore student and admin/warden registration for DORMLY. Account creation is not yet available.",
    ),
  component: Register,
});
function Register() {
  const { role } = Route.useSearch();
  return <AuthScreen key={role ?? "student"} mode="register" initialRole={role ?? "student"} />;
}

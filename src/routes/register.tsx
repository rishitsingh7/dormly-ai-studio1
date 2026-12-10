import { createFileRoute } from "@tanstack/react-router";
import { AuthScreen } from "@/components/dormly/auth-screen";
import { pageHead, roleSearch } from "@/lib/dormly";
export const Route = createFileRoute("/register")({
  validateSearch: roleSearch,
  head: () =>
    pageHead(
      "Try the demo accounts",
      "Explore DORMLY’s preset student and admin/warden demo accounts. This college prototype does not create real accounts.",
    ),
  component: Register,
});
function Register() {
  const { role } = Route.useSearch();
  return <AuthScreen key={role ?? "student"} mode="register" initialRole={role ?? "student"} />;
}

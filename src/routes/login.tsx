import { createFileRoute } from "@tanstack/react-router";
import { AuthScreen } from "@/components/dormly/auth-screen";
import { pageHead, roleSearch } from "@/lib/dormly";
export const Route = createFileRoute("/login")({
  validateSearch: roleSearch,
  head: () =>
    pageHead(
      "Welcome back",
      "Explore the DORMLY login interface for students and hostel admins or wardens. Sign-in is not yet available.",
    ),
  component: Login,
});
function Login() {
  const { role } = Route.useSearch();
  return <AuthScreen key={role ?? "student"} mode="login" initialRole={role ?? "student"} />;
}

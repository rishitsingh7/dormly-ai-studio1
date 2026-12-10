import { createFileRoute, redirect } from "@tanstack/react-router";
import { AuthScreen } from "@/components/dormly/auth-screen";
import { pageHead, roleSearch } from "@/lib/dormly";
import { demoDestination } from "@/lib/demo-auth";
export const Route = createFileRoute("/login")({
  validateSearch: roleSearch,
  beforeLoad: ({ context }) => {
    const session = context.demoAuth.getSession();
    if (session) throw redirect({ to: demoDestination(session.role), replace: true });
  },
  head: () =>
    pageHead(
      "Welcome back",
      "Try DORMLY’s college-project demo login using preset Student or Admin/Warden accounts. No real authentication or account creation.",
    ),
  component: Login,
});
function Login() {
  const { role } = Route.useSearch();
  return <AuthScreen key={role ?? "student"} mode="login" initialRole={role ?? "student"} />;
}

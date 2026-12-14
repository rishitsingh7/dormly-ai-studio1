import { useSyncExternalStore } from "react";
import { useNavigate, useRouteContext } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export function useDemoSession() {
  const { demoAuth } = useRouteContext({ from: "__root__" });
  return useSyncExternalStore(demoAuth.subscribe, demoAuth.getSession, () => null);
}
export function DemoLogout({ onDark = false }: { onDark?: boolean }) {
  const { demoAuth, queryClient } = useRouteContext({ from: "__root__" });
  const navigate = useNavigate();
  return (
    <Button
      variant={onDark ? "hero" : "outline"}
      onClick={async () => {
        await queryClient.cancelQueries();
        queryClient.clear();
        demoAuth.logout();
        await navigate({ to: "/login", replace: true });
      }}
    >
      <LogOut /> Log out
    </Button>
  );
}

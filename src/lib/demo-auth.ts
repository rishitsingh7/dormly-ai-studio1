import type { Role } from "@/lib/dormly";

// Public evaluation accounts, not secrets or production authentication.
export const demoAccounts = {
  student: {
    role: "student",
    label: "Student",
    email: "student@dormly.com",
    password: "student123",
  },
  admin: { role: "admin", label: "Admin/Warden", email: "admin@dormly.com", password: "admin123" },
} as const;
export type DemoSession = { role: Role; email: string };
export function validateDemoCredentials(
  role: Role,
  email: string,
  password: string,
): DemoSession | null {
  const account = demoAccounts[role];
  return email.trim().toLowerCase() === account.email && password === account.password
    ? { role: account.role, email: account.email }
    : null;
}
export function demoDestination(role: Role) {
  return role === "student" ? "/student-dashboard" : "/admin-dashboard";
}
export function demoAccessDestination(session: DemoSession | null, requestedRole: Role) {
  if (!session) return "/login";
  return session.role === requestedRole ? null : demoDestination(session.role);
}
export function createDemoAuth() {
  // One store per router. Deliberately ephemeral: refresh ends this demonstration session.
  let session: DemoSession | null = null;
  const listeners = new Set<() => void>();
  const notify = () => listeners.forEach((listener) => listener());
  return {
    getSession: () => session,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    login: (role: Role, email: string, password: string) => {
      const validated = validateDemoCredentials(role, email, password);
      if (!validated) return null;
      session = validated;
      notify();
      return validated;
    },
    logout: () => {
      session = null;
      notify();
    },
  };
}
export type DemoAuth = ReturnType<typeof createDemoAuth>;

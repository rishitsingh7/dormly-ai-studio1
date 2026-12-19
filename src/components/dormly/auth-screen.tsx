import { useState, type FormEvent } from "react";
import { Link, useNavigate, useRouteContext } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  GraduationCap,
  Eye,
  EyeOff,
  Info,
  HeartHandshake,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Role } from "@/lib/dormly";
import { demoAccounts, demoDestination } from "@/lib/demo-auth";
import lounge from "@/assets/lounge.png.asset.json";

export function AuthScreen({
  mode,
  initialRole,
}: {
  mode: "login" | "register";
  initialRole: Role;
}) {
  const [role, setRole] = useState<Role>(initialRole);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { demoAuth } = useRouteContext({ from: "__root__" });
  const navigate = useNavigate();
  const register = mode === "register";
  function selectRole(nextRole: Role) {
    setRole(nextRole);
    setEmail("");
    setPassword("");
    setError("");
    setShowPassword(false);
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setError("");
    if (!email.trim() || !password) {
      setError("Enter your demo email and password.");
      return;
    }
    const session = demoAuth.login(role, email, password);
    if (!session) {
      setError(
        `Invalid credentials for ${role === "student" ? "Student" : "Admin/Warden"}. Use the matching demo account below.`,
      );
      return;
    }
    setBusy(true);
    try {
      await navigate({ to: demoDestination(session.role), replace: true });
    } catch {
      demoAuth.logout();
      setError("The demo destination could not open. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  function applyDemoAccount(nextRole: Role) {
    const account = demoAccounts[nextRole];
    setRole(nextRole);
    setEmail(account.email);
    setPassword(account.password);
    setError("");
    setShowPassword(false);
    document.getElementById("email")?.focus();
  }
  return (
    <main className="page-container py-9 md:py-14">
      <div className="grid overflow-hidden rounded-lg border border-border bg-card lg:grid-cols-2">
        <aside className="auth-aside relative hidden min-h-[680px] flex-col justify-between overflow-hidden p-12 lg:flex">
          <img
            src={lounge.url}
            alt="A welcoming student hostel common room"
            className="hero-image opacity-35"
          />
          <div className="hero-shade" />
          <div className="relative">
            <HeartHandshake size={34} strokeWidth={1.4} />
            <p className="mt-6 text-xs font-medium uppercase tracking-[.16em]">A PLACE TO BELONG</p>
            <h2 className="mt-5 text-4xl font-semibold leading-snug">
              Less hassle.
              <br />
              More home.
              <br />
              That’s DORMLY.
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-7 text-hero-muted">
              A shared space for better conversations, everyday care, and a happier hostel
              community.
            </p>
          </div>
          <p className="relative text-sm text-hero-muted">
            For students. For wardens. For better living.
          </p>
        </aside>
        <section className="px-6 py-9 sm:px-12 sm:py-12">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-primary">
            DORMLY · COLLEGE PROJECT PROTOTYPE
          </p>
          <h1 className="mt-4 text-3xl font-bold">
            {register ? "Try the demo." : "Welcome back."}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {register
              ? "Two demo accounts. One connected community."
              : "Choose your role and log in with a demo account."}
          </p>
          <div
            className="mt-6 flex gap-2.5 rounded-md bg-muted p-3.5 text-xs leading-6 text-muted-foreground"
            id="demo-notice"
          >
            <Info className="mt-1 size-4 shrink-0" />
            <p>
              Demonstration prototype only. No real authentication or account creation. Use only the
              public demo credentials below. Refreshing ends the demo session.
            </p>
          </div>
          {!register && (
            <>
              <fieldset className="mt-7" disabled={busy}>
                <legend className="mb-3 text-sm font-medium">I’m logging in as a</legend>
                <div className="grid grid-cols-2 gap-3">
                  {(
                    [
                      { value: "student", label: "Student", icon: GraduationCap },
                      { value: "admin", label: "Admin / Warden", icon: Building2 },
                    ] as const
                  ).map((item) => (
                    <Button
                      type="button"
                      key={item.value}
                      variant={role === item.value ? "role" : "outline"}
                      aria-pressed={role === item.value}
                      onClick={() => selectRole(item.value)}
                      className="h-13 gap-2 px-2 text-xs sm:text-sm"
                    >
                      <item.icon />
                      {item.label}
                    </Button>
                  ))}
                </div>
              </fieldset>
              <form className="mt-7 space-y-5" noValidate onSubmit={submit}>
                <label className="block text-sm font-medium" htmlFor="email">
                  Email address
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder={demoAccounts[role].email}
                    className="auth-input mt-2"
                    value={email}
                    disabled={busy}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setError("");
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "login-error" : "demo-notice"}
                  />
                </label>
                <div>
                  <label className="block text-sm font-medium" htmlFor="password">
                    Password
                  </label>
                  <div className="relative mt-2">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="off"
                      placeholder="Enter the demo password"
                      className="auth-input pr-12"
                      value={password}
                      disabled={busy}
                      onChange={(event) => {
                        setPassword(event.target.value);
                        setError("");
                      }}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? "login-error" : "demo-notice"}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      type="button"
                      className="absolute right-1 top-1"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      aria-pressed={showPassword}
                    >
                      {showPassword ? <EyeOff /> : <Eye />}
                    </Button>
                  </div>
                </div>
                {error && (
                  <p id="login-error" role="alert" className="text-sm leading-6 text-destructive">
                    {error}
                  </p>
                )}
                <Button
                  type="submit"
                  disabled={busy}
                  aria-describedby="demo-notice"
                  className="h-12 w-full"
                >
                  {busy ? "Opening demo…" : "Login"} <ArrowRight />
                </Button>
              </form>
            </>
          )}
          <section
            aria-labelledby="demo-accounts-heading"
            className="mt-8 border-t border-border pt-6"
          >
            <h2 id="demo-accounts-heading" className="text-base font-bold">
              Demo Accounts
            </h2>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">
              {register
                ? "Account registration is not available. Try either preset account instead."
                : "For evaluators: use the account that matches your selected role."}
            </p>
            <div className="mt-3 divide-y divide-border">
              {(["student", "admin"] as const).map((accountRole) => {
                const account = demoAccounts[accountRole];
                const Icon = accountRole === "student" ? GraduationCap : Building2;
                return (
                  <div key={accountRole} className="py-4">
                    <h3 className="flex items-center gap-2 text-sm font-semibold">
                      <Icon size={17} className="text-muted-foreground" />
                      {account.label}
                    </h3>
                    <dl className="mt-2 space-y-1 text-xs leading-6">
                      <div className="flex flex-wrap gap-x-2">
                        <dt className="text-muted-foreground">Email:</dt>
                        <dd className="break-all">{account.email}</dd>
                      </div>
                      <div className="flex flex-wrap gap-x-2">
                        <dt className="text-muted-foreground">Password:</dt>
                        <dd>
                          <code>{account.password}</code>
                        </dd>
                      </div>
                    </dl>
                    {register ? (
                      <Button variant="link" className="mt-2 h-auto px-0 py-1 text-xs" asChild>
                        <Link to="/login" search={{ role: accountRole }}>
                          Try {accountRole === "student" ? "Student" : "Admin/Warden"} demo{" "}
                          <ArrowRight />
                        </Link>
                      </Button>
                    ) : (
                      <Button
                        variant="link"
                        disabled={busy}
                        className="mt-2 h-auto px-0 py-1 text-xs"
                        type="button"
                        onClick={() => applyDemoAccount(accountRole)}
                      >
                        Use {accountRole === "student" ? "Student" : "Admin/Warden"} demo{" "}
                        <ArrowRight />
                      </Button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
          <p className="mt-5 text-center text-sm text-muted-foreground">
            {register ? "Ready to try DORMLY? " : "Here to evaluate? "}
            <Link
              to={register ? "/login" : "/register"}
              search={{ role }}
              className="font-semibold text-primary hover:underline"
            >
              {register ? "Go to Login" : "View demo accounts"}
            </Link>
          </p>
          <div className="mt-8 border-t border-border pt-5 text-center">
            <Link to="/" className="text-xs text-muted-foreground hover:text-foreground">
              ← Back to Home
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

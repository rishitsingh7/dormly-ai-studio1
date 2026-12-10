import { useState } from "react";
import { Link } from "@tanstack/react-router";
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
  const register = mode === "register";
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
            YOUR DORMLY COMMUNITY
          </p>
          <h1 className="mt-4 text-3xl font-bold">
            {register ? "Find your place." : "Welcome back."}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {register
              ? "A better hostel experience starts with you."
              : "Good to see you. Make yourself at home."}
          </p>
          <fieldset className="mt-8">
            <legend className="mb-3 text-sm font-medium">
              {register ? "I’m joining as a" : "I’m logging in as a"}
            </legend>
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
                  onClick={() => setRole(item.value)}
                  className="h-13 gap-2 px-2 text-xs sm:text-sm"
                >
                  <item.icon />
                  {item.label}
                </Button>
              ))}
            </div>
          </fieldset>
          <form className="mt-7 space-y-5" onSubmit={(event) => event.preventDefault()}>
            {register && (
              <label className="block text-sm font-medium" htmlFor="full-name">
                Full name
                <input
                  id="full-name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your full name"
                  className="auth-input mt-2"
                />
              </label>
            )}
            <label className="block text-sm font-medium" htmlFor="email">
              Email address
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className="auth-input mt-2"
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
                  autoComplete={register ? "new-password" : "current-password"}
                  placeholder={register ? "Choose a password" : "Enter your password"}
                  className="auth-input pr-12"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  type="button"
                  className="absolute right-1 top-1"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </Button>
              </div>
            </div>
            <div
              className="flex gap-2.5 rounded-md bg-muted p-3.5 text-xs leading-6 text-muted-foreground"
              id="preview-notice"
            >
              <Info className="mt-1 size-4 shrink-0" />
              <p>
                This is a visual preview. {register ? "Account creation" : "Sign-in"} is not
                available yet, and your details are not saved.
              </p>
            </div>
            <Button
              type="submit"
              disabled
              aria-describedby="preview-notice"
              className="h-12 w-full"
            >
              {register ? "Create account" : "Log in"} <ArrowRight />
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {register ? "Already have a place here? " : "New to DORMLY? "}
            <Link
              to={register ? "/login" : "/register"}
              search={{ role }}
              className="font-semibold text-primary hover:underline"
            >
              {register ? "Log in" : "Create an account"}
            </Link>
          </p>
          <div className="mt-8 border-t border-border pt-5 text-center">
            <Link to="/" className="text-xs text-muted-foreground hover:text-foreground">
              ← Back to DORMLY
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

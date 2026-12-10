import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  GraduationCap,
  Building2,
  HeartHandshake,
  ShieldCheck,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FeatureGrid } from "@/components/dormly/feature-grid";
import { pageHead } from "@/lib/dormly";
import lounge from "@/assets/lounge.png.asset.json";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Smarter hostel living, simpler everyday management",
      "One platform connecting students and wardens to manage hostel complaints, laundry, maintenance requests and everyday hostel concerns with ease.",
    ),
  component: Home,
});
function Home() {
  return (
    <main>
      <section className="page-container pt-7">
        <div className="hero rounded-lg">
          <img
            className="hero-image"
            src={lounge.url}
            alt="Students spending time together in a bright, welcoming hostel lounge"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="hero-content enter text-hero-foreground">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-hero-foreground/30 bg-hero-foreground/10 px-3.5 py-2 text-xs">
              <span className="size-1.5 rounded-full bg-primary" /> A little less hassle. A lot more
              home.
            </div>
            <h1 className="hero-title max-w-xl">
              DORMLY.
              <br />
              Smarter hostel living, simpler everyday management.
            </h1>
            <p className="hero-subtitle mt-5 max-w-[420px]">
              One platform connecting students and wardens to manage hostel complaints, laundry,
              maintenance requests and everyday hostel concerns with ease.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link to="/register">
                  Get Started <ArrowUpRight />
                </Link>
              </Button>
              <Button
                variant="hero"
                size="lg"
                onClick={() =>
                  document.getElementById("features")?.scrollIntoView({
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                      ? "instant"
                      : "smooth",
                    block: "start",
                  })
                }
              >
                Explore Features <ArrowRight />
              </Button>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs text-hero-muted">
              <span className="flex items-center gap-1.5">
                <Check size={14} /> Made for students
              </span>
              <span className="flex items-center gap-1.5">
                <Check size={14} /> Built for wardens
              </span>
            </div>
          </div>
        </div>
      </section>
      <section
        aria-label="DORMLY values"
        className="page-container grid grid-cols-1 gap-5 border-b border-border py-7 sm:grid-cols-3"
      >
        {[
          {
            icon: HeartHandshake,
            title: "One connected community",
            text: "Students and wardens, on the same page.",
          },
          {
            icon: ShieldCheck,
            title: "A space for every voice",
            text: "Feel heard. Feel supported. Feel at home.",
          },
          {
            icon: Sparkles,
            title: "Everyday life, simplified",
            text: "Less friction in the little things.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-center gap-3 sm:justify-start lg:justify-center"
          >
            <item.icon className="text-muted-foreground" size={24} strokeWidth={1.5} />
            <div>
              <h2 className="font-sans text-sm font-semibold">{item.title}</h2>
              <p className="mt-1 text-xs text-muted-foreground">{item.text}</p>
            </div>
          </div>
        ))}
      </section>
      <section id="features" aria-labelledby="features-heading" className="page-container py-16">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[.16em] text-primary">
              THOUGHTFULLY PLANNED
            </p>
            <h2 id="features-heading" className="section-heading">
              A better everyday starts here.
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Five essentials. One place. Designed around the way you live.
            </p>
          </div>
          <Button variant="link" asChild>
            <Link to="/features">
              Explore the features <ArrowRight />
            </Link>
          </Button>
        </div>
        <FeatureGrid />
      </section>
      <section className="border-y border-border bg-secondary/60 py-15">
        <div className="page-container">
          <div className="mb-9 text-center">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[.16em] text-primary">
              TWO ROLES. ONE COMMUNITY.
            </p>
            <h2 className="section-heading">Your hostel. Your place in it.</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              A shared experience, with the right tools for everyone.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="flex gap-5 rounded-lg border border-border bg-card p-7">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-sage text-sage-foreground">
                <GraduationCap size={25} />
              </span>
              <div>
                <h3 className="text-xl font-bold">For students</h3>
                <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">
                  Make yourself at home. Raise concerns, stay updated, and make everyday hostel life
                  a little easier.
                </p>
                <Button className="mt-4 px-0" variant="link" asChild>
                  <Link to="/register" search={{ role: "student" }}>
                    Join as a student <ArrowRight />
                  </Link>
                </Button>
              </div>
            </article>
            <article className="flex gap-5 rounded-lg border border-border bg-card p-7">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-blue text-blue-foreground">
                <Building2 size={25} />
              </span>
              <div>
                <h3 className="text-xl font-bold">For admins & wardens</h3>
                <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">
                  Build a happier community. Keep requests organized, coordinate care, and stay
                  connected with students.
                </p>
                <Button className="mt-4 px-0" variant="link" asChild>
                  <Link to="/register" search={{ role: "admin" }}>
                    Join as an admin <ArrowRight />
                  </Link>
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="page-container flex flex-col items-center gap-5 py-16 text-center">
        <MessageCircle size={30} className="text-primary" strokeWidth={1.5} />
        <h2 className="section-heading">Good living starts with connection.</h2>
        <p className="max-w-lg text-sm leading-7 text-muted-foreground">
          A place where everyday concerns lead to better conversations.
          <br className="hidden sm:block" /> That’s the community we’re building with DORMLY.
        </p>
        <Button size="lg" asChild>
          <Link to="/register">
            Get started with DORMLY <ArrowUpRight />
          </Link>
        </Button>
      </section>
    </main>
  );
}

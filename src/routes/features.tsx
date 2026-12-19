import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { FeatureGrid } from "@/components/dormly/feature-grid";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/features")({
  head: () =>
    pageHead(
      "Connected hostel features",
      "Explore all five DORMLY features implemented in the interactive demo: complaints, smart laundry, anonymous escalation, status tracking, and maintenance.",
    ),
  component: Features,
});
function Features() {
  return (
    <main className="page-container min-h-[70vh] py-16">
      <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary">
        THE DORMLY PROTOTYPE
      </p>
      <h1 className="section-heading max-w-2xl">
        The little things that make
        <br className="hidden sm:block" /> a big difference.
      </h1>
      <p className="mb-10 mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
        Five connected essentials for students and wardens—all available to try in the interactive
        Student and Admin/Warden demo workspaces.
      </p>
      <FeatureGrid detailed />
      <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-7">
        <p className="max-w-xl text-sm leading-6 text-muted-foreground">
          All five features run in this browser-based prototype using shared local demo records.
          Try switching between the Student and Admin/Warden demo accounts to see updates live.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/login">
              Try the demo <ArrowRight />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/how-it-works">
              Meet your role <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}

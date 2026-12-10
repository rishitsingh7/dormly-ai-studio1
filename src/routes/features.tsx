import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { FeatureGrid } from "@/components/dormly/feature-grid";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/dormly";
export const Route = createFileRoute("/features")({
  head: () =>
    pageHead(
      "Thoughtfully planned features",
      "Explore all five planned DORMLY features, from complaints and laundry to anonymous escalation, tracking, and maintenance.",
    ),
  component: Features,
});
function Features() {
  return (
    <main className="page-container min-h-[70vh] py-16">
      <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary">
        THE DORMLY VISION
      </p>
      <h1 className="section-heading max-w-2xl">
        The little things that make
        <br className="hidden sm:block" /> a big difference.
      </h1>
      <p className="mb-10 mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
        Five connected essentials for students and wardens. Each is planned to make hostel and PG
        life more organized, open, and comfortable.
      </p>
      <FeatureGrid detailed />
      <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-7">
        <p className="max-w-xl text-sm leading-6 text-muted-foreground">
          These features are part of our roadmap and are not available yet. DORMLY is currently a
          visual preview.
        </p>
        <Button variant="outline" asChild>
          <Link to="/how-it-works">
            Meet your role <ArrowRight />
          </Link>
        </Button>
      </div>
    </main>
  );
}

import { features } from "@/lib/dormly";
export function FeatureGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {features.map((feature) => (
        <article
          key={feature.id}
          className="feature-card rounded-lg border border-border bg-card p-5"
        >
          <span
            className={`mb-5 flex size-11 items-center justify-center rounded-lg ${feature.tone}`}
          >
            <feature.icon size={22} strokeWidth={1.7} />
          </span>
          <h3 className="min-h-12 text-[15px] font-bold leading-6">{feature.title}</h3>
          <p className="mt-3 text-[13px] leading-[1.8] text-muted-foreground">
            {detailed ? feature.detail : feature.description}
          </p>
          {detailed && (
            <span className="mt-5 inline-flex text-xs font-medium text-sage-foreground">
              Available in demo
            </span>
          )}
        </article>
      ))}
    </div>
  );
}

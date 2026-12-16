import { useState, type ChangeEvent } from "react";
import { ImagePlus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Attachment, Status } from "@/lib/student-data";
export function PageHeading({
  title,
  description,
  eyebrow = "DORMLY · STUDENT SPACE",
}: {
  title: string;
  description: string;
  eyebrow?: string;
}) {
  return (
    <div className="mb-8">
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-sage-foreground">
        {eyebrow}
      </p>
      <h1 className="section-heading">{title}</h1>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}
export function StatusBadge({ status }: { status: Status }) {
  const tone =
    status === "Resolved"
      ? "bg-sage text-sage-foreground"
      : status === "Escalated"
        ? "bg-accent text-accent-foreground"
        : status === "In Progress" || status === "Assigned"
          ? "bg-blue text-blue-foreground"
          : "bg-gold text-gold-foreground";
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${tone}`}
    >
      {status}
    </span>
  );
}
export function PhotoInput({
  attachment,
  onChange,
}: {
  attachment: Attachment | undefined;
  onChange: (attachment: Attachment | undefined) => void;
}) {
  const [error, setError] = useState("");
  async function select(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setError("");
    if (!file) return;
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 5 * 1024 * 1024
    ) {
      setError("Choose a JPG, PNG, or WebP photo under 5 MB.");
      event.target.value = "";
      return;
    }
    try {
      const url = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () =>
          typeof reader.result === "string" ? resolve(reader.result) : reject();
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      onChange({ name: file.name, url });
    } catch {
      setError("This photo could not be read. Please choose another.");
    }
  }
  return (
    <div>
      <label htmlFor="photo" className="mb-2 block text-sm font-medium">
        Photo attachment <span className="font-normal text-muted-foreground">(optional)</span>
      </label>
      <div className="rounded-lg border border-dashed border-border bg-muted/40 p-4">
        <div className="flex items-center gap-3">
          <ImagePlus size={20} className="shrink-0 text-muted-foreground" />
          <input
            id="photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="min-w-0 text-xs"
            onChange={select}
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">JPG, PNG, or WebP · Up to 5 MB</p>
        {attachment && (
          <div className="mt-4 flex items-center gap-3">
            <img
              src={attachment.url}
              alt="Selected attachment"
              className="size-16 rounded object-cover"
            />
            <span className="min-w-0 flex-1 break-all text-xs">{attachment.name}</span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Remove photo"
              onClick={() => {
                onChange(undefined);
                const input = document.getElementById("photo");
                if (input instanceof HTMLInputElement) input.value = "";
              }}
            >
              <X />
            </Button>
          </div>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-2 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

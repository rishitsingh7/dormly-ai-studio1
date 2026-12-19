import { useState, type ChangeEvent } from "react";
import {
  AlertCircle,
  CircleCheck,
  Clock3,
  Flag,
  ImagePlus,
  MessageSquareText,
  UserCheck,
  X,
} from "lucide-react";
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
    <div className="page-heading mb-8">
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-sage-foreground">
        {eyebrow}
      </p>
      <h1 className="section-heading">{title}</h1>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}
export function StatusBadge({ status }: { status: Status }) {
  const meta =
    status === "Resolved"
      ? { cls: "status-resolved", icon: CircleCheck }
      : status === "Escalated"
        ? { cls: "status-escalated", icon: Flag }
        : status === "Assigned"
          ? { cls: "status-assigned", icon: UserCheck }
          : status === "In Progress"
            ? { cls: "status-progress", icon: Clock3 }
            : status === "Responded"
              ? { cls: "status-responded", icon: MessageSquareText }
              : { cls: "status-submitted", icon: Clock3 };
  const Icon = meta.icon;
  return (
    <span className={`status-badge ${meta.cls}`}>
      <Icon />
      {status}
    </span>
  );
}
const MAX_SOURCE_PHOTO_BYTES = 5 * 1024 * 1024;
const MAX_ENCODED_PHOTO_LENGTH = 750_000;
const ACCEPTED_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === "string"
        ? resolve(reader.result)
        : reject(new Error("Read failed"));
    reader.onerror = () => reject(new Error("Read failed"));
    reader.readAsDataURL(file);
  });
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Image load failed"));
    image.src = url;
  });
}

async function compressImageForStorage(file: File): Promise<string> {
  // Preserve already compact files (including transparent PNGs) as-is.
  if (file.size <= 250 * 1024) {
    const direct = await readFileAsDataUrl(file);
    if (direct.length <= MAX_ENCODED_PHOTO_LENGTH) return direct;
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const image = await loadImage(objectUrl);
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("Canvas unavailable");
    }

    const attempts = [
      { maxDim: 1280, quality: 0.82 },
      { maxDim: 1280, quality: 0.68 },
      { maxDim: 960, quality: 0.62 },
      { maxDim: 800, quality: 0.5 },
    ];

    for (const { maxDim, quality } of attempts) {
      const scale = Math.min(1, maxDim / Math.max(image.naturalWidth, image.naturalHeight, 1));
      const width = Math.max(1, Math.round(image.naturalWidth * scale));
      const height = Math.max(1, Math.round(image.naturalHeight * scale));
      canvas.width = width;
      canvas.height = height;
      // Fill with white so transparent PNGs compress cleanly to JPEG.
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, width, height);
      context.drawImage(image, 0, 0, width, height);

      const candidate = canvas.toDataURL("image/jpeg", quality);
      if (candidate.length <= MAX_ENCODED_PHOTO_LENGTH) {
        return candidate;
      }
    }

    throw new Error("Image too large after compression");
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function PhotoInput({
  attachment,
  onChange,
}: {
  attachment: Attachment | undefined;
  onChange: (attachment: Attachment | undefined) => void;
}) {
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);
  async function select(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setError("");
    if (!file) return;
    if (!ACCEPTED_PHOTO_TYPES.includes(file.type) || file.size > MAX_SOURCE_PHOTO_BYTES) {
      setError("Choose a JPG, PNG, or WebP photo under 5 MB.");
      event.target.value = "";
      return;
    }
    setProcessing(true);
    try {
      const url = await compressImageForStorage(file);
      onChange({ name: file.name, url });
    } catch (err) {
      const tooLarge = err instanceof Error && err.message.includes("too large");
      setError(
        tooLarge
          ? "This photo is still too large to save reliably in browser storage. Please choose a smaller image."
          : "This photo could not be processed. Please choose another JPG, PNG, or WebP image.",
      );
      event.target.value = "";
    } finally {
      setProcessing(false);
    }
  }
  return (
    <div>
      <label htmlFor="photo" className="mb-2 block text-sm font-medium">
        Photo attachment <span className="font-normal text-muted-foreground">(optional)</span>
      </label>
      <div className="photo-upload rounded-lg border border-dashed border-border bg-muted/40 p-4">
        <div className="flex items-center gap-3">
          <ImagePlus size={20} className="shrink-0 text-muted-foreground" />
          <input
            id="photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={processing}
            className="min-w-0 text-xs"
            onChange={select}
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {processing
            ? "Optimizing photo for browser storage…"
            : "JPG, PNG, or WebP · Up to 5 MB (automatically resized for browser storage)"}
        </p>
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
        <p role="alert" className="feedback feedback-error mt-2">
          <AlertCircle />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

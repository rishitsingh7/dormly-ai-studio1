import { MessageSquareText, WashingMachine, ShieldCheck, CircleCheck, Wrench } from "lucide-react";

export const features = [
  {
    id: "complaints",
    title: "Complaint Management",
    description: "A clear channel to raise concerns and keep every conversation in one place.",
    detail:
      "Students can submit hostel concerns with descriptions and optional photo attachments. Wardens get a structured queue to review, assign teams, update status, and respond to each complaint.",
    icon: MessageSquareText,
    tone: "bg-accent text-accent-foreground",
  },
  {
    id: "laundry",
    title: "Smart Laundry Management",
    description: "Less waiting, more living. A smarter way to plan your laundry day.",
    detail:
      "Students can check live machine availability, register 45-minute cycles, and track collection reminders. Administrators get a central view of active and completed laundry sessions.",
    icon: WashingMachine,
    tone: "bg-blue text-blue-foreground",
  },
  {
    id: "anonymous",
    title: "Anonymous Complaints & Escalation",
    description: "Your voice matters. Raise sensitive concerns with confidence.",
    detail:
      "Students can submit sensitive concerns anonymously—hiding their name from other students while keeping it visible to the warden—and escalate unresolved issues with a reason for priority review.",
    icon: ShieldCheck,
    tone: "bg-sage text-sage-foreground",
  },
  {
    id: "tracking",
    title: "Complaint Status Tracking",
    description: "Stay in the loop, from the first report to the final resolution.",
    detail:
      "Students can search, filter, and follow every complaint from submission through assignment, progress, response, escalation, and resolution with a shared timestamped timeline.",
    icon: CircleCheck,
    tone: "bg-gold text-gold-foreground",
  },
  {
    id: "maintenance",
    title: "Maintenance Requests",
    description: "From a leaky tap to a broken light, make room for quick fixes.",
    detail:
      "Students can report room and shared-space repairs with categories, descriptions, and optional photos. Wardens can assign maintenance teams, update statuses, and leave remarks.",
    icon: Wrench,
    tone: "bg-accent text-accent-foreground",
  },
] as const;

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | DORMLY` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | DORMLY` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
export type Role = "student" | "admin";
export function roleSearch(search: Record<string, unknown>): { role?: Role } {
  return search["role"] === "admin" || search["role"] === "student" ? { role: search["role"] } : {};
}

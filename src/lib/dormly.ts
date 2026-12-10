import { MessageSquareText, WashingMachine, ShieldCheck, CircleCheck, Wrench } from "lucide-react";

export const features = [
  {
    id: "complaints",
    title: "Complaint Management",
    description: "A clear channel to raise concerns and keep every conversation in one place.",
    detail:
      "Students will be able to submit hostel concerns with context and attachments. Wardens will have a structured view to review, assign, and respond to each complaint.",
    icon: MessageSquareText,
    tone: "bg-accent text-accent-foreground",
  },
  {
    id: "laundry",
    title: "Smart Laundry Management",
    description: "Less waiting, more living. A smarter way to plan your laundry day.",
    detail:
      "Students will be able to see laundry availability and organize their laundry schedule. Administrators will have a central view of laundry requests and operations.",
    icon: WashingMachine,
    tone: "bg-blue text-blue-foreground",
  },
  {
    id: "anonymous",
    title: "Anonymous Complaints & Escalation",
    description: "Your voice matters. Raise sensitive concerns with confidence.",
    detail:
      "A dedicated channel will let students raise sensitive concerns anonymously, with an escalation process for issues that need further attention.",
    icon: ShieldCheck,
    tone: "bg-sage text-sage-foreground",
  },
  {
    id: "tracking",
    title: "Complaint Status Tracking",
    description: "Stay in the loop, from the first report to the final resolution.",
    detail:
      "Students will be able to follow the progress of their complaints. Clear status updates will connect students and wardens throughout the resolution process.",
    icon: CircleCheck,
    tone: "bg-gold text-gold-foreground",
  },
  {
    id: "maintenance",
    title: "Maintenance Requests",
    description: "From a leaky tap to a broken light, make room for quick fixes.",
    detail:
      "Students will be able to report room and shared-space maintenance needs. Wardens will be able to organize requests and coordinate the work needed.",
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

import {
  LayoutDashboard,
  MessageSquareText,
  ListChecks,
  WashingMachine,
  Wrench,
  UserRound,
  GraduationCap,
} from "lucide-react";
import { WorkspaceShell, type WorkspaceNavItem } from "@/components/dormly/workspace-shell";
import { student } from "@/lib/student-data";
const navigation: readonly WorkspaceNavItem[] = [
  { to: "/student-dashboard", title: "Dashboard", icon: LayoutDashboard },
  { to: "/student-dashboard/complaints", title: "Complaints", icon: MessageSquareText },
  { to: "/student-dashboard/track-complaints", title: "Track Complaints", icon: ListChecks },
  { to: "/student-dashboard/laundry", title: "Smart Laundry", icon: WashingMachine },
  { to: "/student-dashboard/maintenance", title: "Maintenance Requests", icon: Wrench },
  { to: "/student-dashboard/profile", title: "My Profile", icon: UserRound },
];
export function StudentLayout() {
  return (
    <WorkspaceShell
      role="Student"
      navigation={navigation}
      detailParent="/student-dashboard/track-complaints"
      profileTo="/student-dashboard/profile"
      profileName={student.name}
      profileLine={`${student.hostel} · ${student.room}`}
      profileIcon={GraduationCap}
      note="Demo records stay in this browser. Nothing is sent to a real warden."
      footer="DORMLY student prototype · Shared demo records are saved in this browser."
    />
  );
}

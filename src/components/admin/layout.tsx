import {
  LayoutDashboard,
  MessageSquareText,
  Flag,
  WashingMachine,
  Wrench,
  Users,
  ShieldCheck,
} from "lucide-react";
import { WorkspaceShell, type WorkspaceNavItem } from "@/components/dormly/workspace-shell";
import { admin } from "@/lib/student-data";
const navigation: readonly WorkspaceNavItem[] = [
  { to: "/admin-dashboard", title: "Dashboard", icon: LayoutDashboard },
  { to: "/admin-dashboard/complaints", title: "Complaint Management", icon: MessageSquareText },
  { to: "/admin-dashboard/escalated", title: "Escalated Complaints", icon: Flag },
  { to: "/admin-dashboard/maintenance", title: "Maintenance Management", icon: Wrench },
  { to: "/admin-dashboard/laundry", title: "Laundry Management", icon: WashingMachine },
  { to: "/admin-dashboard/students", title: "Student Management", icon: Users },
  { to: "/admin-dashboard/profile", title: "Admin Profile", icon: ShieldCheck },
];
export function AdminLayout() {
  return (
    <WorkspaceShell
      role="Admin"
      navigation={navigation}
      detailParent="/admin-dashboard/complaints"
      profileTo="/admin-dashboard/profile"
      profileName={admin.name}
      profileLine={`${admin.role} · ${admin.hostel}`}
      profileIcon={ShieldCheck}
      note="Sample records and temporary changes. No real students are contacted."
      footer="DORMLY admin prototype · Your updates are shared with the Student demo until the page is refreshed."
    />
  );
}

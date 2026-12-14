export const student = {
  name: "Rishit Singh",
  email: "student@dormly.com",
  studentId: "STU-2026-1042",
  room: "B-204",
  hostel: "Maple Hall",
  course: "B.Tech · Computer Science",
  year: "Third year",
  warden: "Dr. Meera Sharma",
};
export const complaintCategories = [
  "Cleanliness",
  "Water Supply",
  "Electricity",
  "Wi-Fi",
  "Security",
  "Other",
] as const;
export const maintenanceCategories = [
  "Electrical",
  "Plumbing",
  "Furniture",
  "Wi-Fi",
  "Other",
] as const;
export const statuses = [
  "Submitted",
  "Assigned",
  "In Progress",
  "Responded",
  "Resolved",
  "Escalated",
] as const;
export type Status = (typeof statuses)[number];
export type Attachment = { name: string; url: string };
export type Update = { date: string; text: string };
export type Complaint = {
  id: string;
  title: string;
  category: string;
  description: string;
  anonymous: boolean;
  studentName: string;
  date: string;
  status: Status;
  updates: Update[];
  attachment?: Attachment;
};
export type Maintenance = {
  id: string;
  category: string;
  description: string;
  date: string;
  status: Status;
  attachment?: Attachment;
};
export type Laundry = {
  id: string;
  machine: number;
  start: string;
  end: string;
  collected: boolean;
  reminder: boolean;
};
export type StudentState = {
  complaints: Complaint[];
  maintenance: Maintenance[];
  laundry: Laundry[];
};
export function initialStudentData(): StudentState {
  return {
    complaints: [
      {
        id: "CMP-1006",
        title: "Slow Wi-Fi in Block B",
        category: "Wi-Fi",
        description:
          "The connection drops frequently in the study area, especially during evening classes.",
        anonymous: false,
        studentName: student.name,
        date: "2026-12-10T08:30:00Z",
        status: "In Progress",
        updates: [
          { date: "2026-12-10T08:30:00Z", text: "Complaint submitted." },
          {
            date: "2026-12-10T09:15:00Z",
            text: "Assigned to the IT team. Router inspection is in progress.",
          },
        ],
      },
      {
        id: "CMP-1005",
        title: "Common room needs cleaning",
        category: "Cleanliness",
        description: "The common room tables and floor need cleaning after the evening gathering.",
        anonymous: true,
        studentName: student.name,
        date: "2026-12-09T15:20:00Z",
        status: "Submitted",
        updates: [
          {
            date: "2026-12-09T15:20:00Z",
            text: "Anonymous complaint submitted. Identity visible to the warden only.",
          },
        ],
      },
      {
        id: "CMP-1004",
        title: "Water dispenser not working",
        category: "Water Supply",
        description: "The drinking-water dispenser on the second floor is not cooling.",
        anonymous: false,
        studentName: student.name,
        date: "2026-12-08T10:00:00Z",
        status: "Resolved",
        updates: [
          { date: "2026-12-08T10:00:00Z", text: "Complaint submitted." },
          {
            date: "2026-12-09T11:00:00Z",
            text: "Cooling unit repaired and tested. Complaint resolved.",
          },
        ],
      },
      {
        id: "CMP-1003",
        title: "Corridor light flickering",
        category: "Electricity",
        description: "The light near the staircase on floor two flickers at night.",
        anonymous: false,
        studentName: student.name,
        date: "2026-12-07T09:00:00Z",
        status: "Responded",
        updates: [
          { date: "2026-12-07T09:00:00Z", text: "Complaint submitted." },
          {
            date: "2026-12-08T10:00:00Z",
            text: "Warden response: a replacement light has been requested.",
          },
        ],
      },
      {
        id: "CMP-1002",
        title: "Main entrance latch loose",
        category: "Security",
        description: "The entrance latch does not close securely.",
        anonymous: true,
        studentName: student.name,
        date: "2026-12-06T12:00:00Z",
        status: "Escalated",
        updates: [
          { date: "2026-12-06T12:00:00Z", text: "Anonymous complaint submitted." },
          { date: "2026-12-07T12:00:00Z", text: "Escalated for priority inspection." },
        ],
      },
      {
        id: "CMP-1001",
        title: "Noise near study room",
        category: "Other",
        description: "Please remind residents to keep the study area quiet after 9 pm.",
        anonymous: false,
        studentName: student.name,
        date: "2026-12-05T09:00:00Z",
        status: "Assigned",
        updates: [
          { date: "2026-12-05T09:00:00Z", text: "Complaint submitted." },
          { date: "2026-12-06T09:00:00Z", text: "Assigned to the floor coordinator." },
        ],
      },
    ],
    maintenance: [
      {
        id: "MNT-1001",
        category: "Plumbing",
        description: "The washbasin tap in room B-204 drips continuously.",
        date: "2026-12-09T10:00:00Z",
        status: "Assigned",
      },
    ],
    laundry: [
      {
        id: "LND-1001",
        machine: 2,
        start: "2026-12-10T10:00:00Z",
        end: "2026-12-10T10:45:00Z",
        collected: false,
        reminder: true,
      },
    ],
  };
}
export function complaintIdentity(complaint: Complaint, viewer: "student" | "warden") {
  return complaint.anonymous && viewer === "student" ? "Anonymous student" : complaint.studentName;
}
export function dashboardCounts(state: StudentState) {
  return {
    total: state.complaints.length,
    pending: state.complaints.filter((c) => c.status !== "Resolved").length,
    resolved: state.complaints.filter((c) => c.status === "Resolved").length,
    laundry: state.laundry.filter((l) => !l.collected).length,
  };
}
export function machineAvailable(state: StudentState, machine: number) {
  return !state.laundry.some((l) => l.machine === machine && !l.collected);
}
export function addComplaint(
  state: StudentState,
  input: Omit<Complaint, "id" | "date" | "status" | "updates" | "studentName">,
  now: string,
): StudentState {
  const complaint: Complaint = {
    ...input,
    id: `CMP-${1001 + state.complaints.length}`,
    date: now,
    status: "Submitted",
    studentName: student.name,
    updates: [
      {
        date: now,
        text: input.anonymous
          ? "Anonymous complaint submitted. Your identity is visible to the warden for investigation."
          : "Complaint submitted.",
      },
    ],
  };
  return { ...state, complaints: [complaint, ...state.complaints] };
}
export function escalateComplaint(state: StudentState, id: string, now: string): StudentState {
  return {
    ...state,
    complaints: state.complaints.map((c) =>
      c.id === id && c.status !== "Resolved" && c.status !== "Escalated"
        ? {
            ...c,
            status: "Escalated",
            updates: [
              ...c.updates,
              { date: now, text: "Escalated by the student for warden review." },
            ],
          }
        : c,
    ),
  };
}
export function addLaundry(state: StudentState, machine: number, now: string): StudentState {
  if (![1, 2, 3, 4].includes(machine) || !machineAvailable(state, machine)) return state;
  const booking: Laundry = {
    id: `LND-${1001 + state.laundry.length}`,
    machine,
    start: now,
    end: new Date(new Date(now).getTime() + 45 * 60000).toISOString(),
    collected: false,
    reminder: true,
  };
  return { ...state, laundry: [booking, ...state.laundry] };
}
export function collectLaundry(state: StudentState, id: string, now: string): StudentState {
  return {
    ...state,
    laundry: state.laundry.map((l) =>
      l.id === id && new Date(now) >= new Date(l.end) ? { ...l, collected: true } : l,
    ),
  };
}
export function addMaintenance(
  state: StudentState,
  input: Pick<Maintenance, "category" | "description" | "attachment">,
  now: string,
): StudentState {
  return {
    ...state,
    maintenance: [
      { ...input, id: `MNT-${1001 + state.maintenance.length}`, date: now, status: "Submitted" },
      ...state.maintenance,
    ],
  };
}
export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
export function formatTime(date: string) {
  return new Date(date).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

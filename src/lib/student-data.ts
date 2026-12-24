export type DemoStudent = {
  name: string;
  email: string;
  studentId: string;
  room: string;
  hostel: string;
  course: string;
  year: string;
  warden: string;
};
export const student: DemoStudent = {
  name: "STUDENT",
  email: "student@dormly.com",
  studentId: "STU-2026-1042",
  room: "B-204",
  hostel: "College Hostel",
  course: "B.E. in Computer Science and Business Systems (CSBS)",
  year: "1st Year",
  warden: "Mr. Arjun Mehta",
};
// Demonstration students only: no accounts exist for them and only `student` can log in.
export const demoStudents: DemoStudent[] = [
  student,
  {
    name: "Ananya Verma",
    email: "ananya.verma@dormly.com",
    studentId: "STU-2026-1017",
    room: "C-305",
    hostel: "College Hostel",
    course: "B.Sc · Physics",
    year: "Second year",
    warden: "Mr. Arjun Mehta",
  },
  {
    name: "Karan Mehta",
    email: "karan.mehta@dormly.com",
    studentId: "STU-2026-1023",
    room: "A-112",
    hostel: "College Hostel",
    course: "B.Com · Accounting",
    year: "First year",
    warden: "Mr. Arjun Mehta",
  },
  {
    name: "Priya Nair",
    email: "priya.nair@dormly.com",
    studentId: "STU-2026-1031",
    room: "C-110",
    hostel: "College Hostel",
    course: "B.Tech · Electronics",
    year: "Fourth year",
    warden: "Mr. Arjun Mehta",
  },
  {
    name: "Arjun Patel",
    email: "arjun.patel@dormly.com",
    studentId: "STU-2026-1038",
    room: "B-207",
    hostel: "College Hostel",
    course: "BBA · Marketing",
    year: "Second year",
    warden: "Mr. Arjun Mehta",
  },
  {
    name: "Sneha Reddy",
    email: "sneha.reddy@dormly.com",
    studentId: "STU-2026-1046",
    room: "A-209",
    hostel: "College Hostel",
    course: "B.A · Economics",
    year: "Third year",
    warden: "Mr. Arjun Mehta",
  },
];
export function findStudent(studentId: string) {
  return demoStudents.find((s) => s.studentId === studentId);
}
export const admin = {
  name: "Mr. Arjun Mehta",
  email: "admin@dormly.com",
  staffId: "WRD-2026-001",
  role: "Chief Warden",
  hostel: "College Hostel",
  office: "Warden office · Ground floor",
  hours: "Mon–Sat · 9:00 am – 6:00 pm",
};
export const authorities = [
  "Warden office",
  "Housekeeping team",
  "IT support team",
  "Electrical maintenance",
  "Plumbing team",
  "Security office",
  "Floor coordinator",
] as const;
export const complaintCategories = [
  "Food and Mess",
  "Hostel Cleanliness",
  "Warden / Staff Behaviour",
  "Security and Safety",
  "Noise and Disturbance",
  "Hostel Rules and Administration",
  "Wi-Fi and Internet",
  "Other Complaints",
] as const;
export const maintenanceCategories = [
  "Electrical Issues",
  "Plumbing and Water Supply",
  "Furniture Repairs",
  "Door and Window Repairs",
  "Bathroom Repairs",
  "Air Conditioning and Fans",
  "Washing Machine Issues",
  "Other Repairs",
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
export type Update = { date: string; text: string; from?: "warden" };
export type Complaint = {
  id: string;
  title: string;
  category: string;
  description: string;
  anonymous: boolean;
  studentName: string;
  studentId: string;
  date: string;
  status: Status;
  updates: Update[];
  attachment?: Attachment;
  assignedTo?: string;
  escalationReason?: string;
};
export type Maintenance = {
  id: string;
  category: string;
  description: string;
  studentName: string;
  studentId: string;
  date: string;
  status: Status;
  remarks: Update[];
  attachment?: Attachment;
  assignedTo?: string;
};
export type Laundry = {
  id: string;
  machine: number;
  start: string;
  end: string;
  collected: boolean;
  reminder: boolean;
  studentName: string;
  studentId: string;
  collectedAt?: string;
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
        id: "CMP-1008",
        title: "Washroom tap leaking on floor three",
        category: "Water Supply",
        description:
          "The second tap in the floor-three washroom has been leaking since last night.",
        anonymous: true,
        studentName: "Ananya Verma",
        studentId: "STU-2026-1017",
        date: "2026-12-11T07:45:00Z",
        status: "Submitted",
        updates: [
          {
            date: "2026-12-11T07:45:00Z",
            text: "Anonymous complaint submitted. Identity visible to the warden only.",
          },
        ],
      },
      {
        id: "CMP-1007",
        title: "Mess hall lights not working",
        category: "Electricity",
        description: "Two tube lights above the serving counter in the mess hall are not working.",
        anonymous: false,
        studentName: "Karan Mehta",
        studentId: "STU-2026-1023",
        date: "2026-12-10T18:10:00Z",
        status: "In Progress",
        assignedTo: "Electrical maintenance",
        updates: [
          { date: "2026-12-10T18:10:00Z", text: "Complaint submitted." },
          {
            date: "2026-12-11T09:00:00Z",
            text: "Assigned to Electrical maintenance.",
            from: "warden",
          },
        ],
      },
      {
        id: "CMP-1006",
        title: "Slow Wi-Fi in Block B",
        category: "Wi-Fi",
        description:
          "The connection drops frequently in the study area, especially during evening classes.",
        anonymous: false,
        studentName: student.name,
        studentId: student.studentId,
        date: "2026-12-10T08:30:00Z",
        status: "In Progress",
        assignedTo: "IT support team",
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
        studentId: student.studentId,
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
        studentId: student.studentId,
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
        studentId: student.studentId,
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
        studentId: student.studentId,
        date: "2026-12-06T12:00:00Z",
        status: "Escalated",
        escalationReason:
          "The latch is still loose after a day and the entrance cannot be secured at night.",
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
        studentId: student.studentId,
        date: "2026-12-05T09:00:00Z",
        status: "Assigned",
        assignedTo: "Floor coordinator",
        updates: [
          { date: "2026-12-05T09:00:00Z", text: "Complaint submitted." },
          { date: "2026-12-06T09:00:00Z", text: "Assigned to the floor coordinator." },
        ],
      },
    ],
    maintenance: [
      {
        id: "MNT-1002",
        category: "Furniture",
        description: "The study chair in room C-110 has a broken leg.",
        studentName: "Priya Nair",
        studentId: "STU-2026-1031",
        date: "2026-12-10T14:00:00Z",
        status: "Submitted",
        remarks: [],
      },
      {
        id: "MNT-1001",
        category: "Plumbing",
        description: "The washbasin tap in room B-204 drips continuously.",
        studentName: student.name,
        studentId: student.studentId,
        date: "2026-12-09T10:00:00Z",
        status: "Assigned",
        assignedTo: "Plumbing team",
        remarks: [
          { date: "2026-12-09T12:00:00Z", text: "Assigned to Plumbing team.", from: "warden" },
        ],
      },
    ],
    laundry: [
      {
        id: "LND-1002",
        machine: 4,
        start: "2026-12-10T11:00:00Z",
        end: "2026-12-10T11:45:00Z",
        collected: false,
        reminder: true,
        studentName: "Arjun Patel",
        studentId: "STU-2026-1038",
      },
      {
        id: "LND-1001",
        machine: 2,
        start: "2026-12-10T10:00:00Z",
        end: "2026-12-10T10:45:00Z",
        collected: false,
        reminder: true,
        studentName: student.name,
        studentId: student.studentId,
      },
    ],
  };
}
// One shared record set serves both dashboards; a student only ever sees their own records.
export function ownRecords(state: StudentState, studentId: string): StudentState {
  return {
    complaints: state.complaints.filter((c) => c.studentId === studentId),
    maintenance: state.maintenance.filter((m) => m.studentId === studentId),
    laundry: state.laundry.filter((l) => l.studentId === studentId),
  };
}
export function complaintIdentity(complaint: Complaint, viewer: "student" | "warden") {
  return complaint.anonymous && viewer === "student" ? "Anonymous student" : complaint.studentName;
}
export type ComplaintFilter = "Active" | "Resolved" | "All" | Status;
export function isActiveComplaint(complaint: Pick<Complaint, "status">) {
  return complaint.status !== "Resolved";
}
export function filterComplaints(
  complaints: readonly Complaint[],
  filter: ComplaintFilter,
  query = "",
  includeStudentFields = false,
) {
  const needle = query.trim().toLowerCase();
  return complaints.filter((c) => {
    const matchesStatus =
      filter === "All" ? true : filter === "Active" ? isActiveComplaint(c) : c.status === filter;
    if (!matchesStatus) return false;
    if (!needle) return true;
    const haystack = includeStudentFields
      ? `${c.id} ${c.title} ${c.studentName} ${c.category}`
      : `${c.id} ${c.title} ${c.category}`;
    return haystack.toLowerCase().includes(needle);
  });
}
export function dashboardCounts(state: StudentState) {
  const total = state.complaints.length;
  const resolved = state.complaints.filter((c) => c.status === "Resolved").length;
  const pending = state.complaints.filter(isActiveComplaint).length;
  return {
    total,
    pending,
    resolved,
    laundry: state.laundry.filter((l) => !l.collected).length,
  };
}
export function adminCounts(state: StudentState) {
  const total = state.complaints.length;
  const resolved = state.complaints.filter((c) => c.status === "Resolved").length;
  const pending = state.complaints.filter(isActiveComplaint).length;
  return {
    total,
    pending,
    resolved,
    escalated: state.complaints.filter((c) => c.status === "Escalated").length,
    pendingMaintenance: state.maintenance.filter((m) => m.status !== "Resolved").length,
    activeLaundry: state.laundry.filter((l) => !l.collected).length,
  };
}
export const laundryMachines = [1, 2, 3, 4] as const;
export function machineAvailable(state: StudentState, machine: number) {
  return !state.laundry.some((l) => l.machine === machine && !l.collected);
}
// Shows all of the student's own sessions (active + collected) plus active reservations
// held by other residents, so every Reserved machine card has a matching session entry.
export function visibleLaundrySessions(state: StudentState, studentId: string): Laundry[] {
  return state.laundry
    .filter((l) => l.studentId === studentId || !l.collected)
    .sort((a, b) => {
      if (a.collected !== b.collected) return a.collected ? 1 : -1;
      return a.machine - b.machine || new Date(b.start).getTime() - new Date(a.start).getTime();
    });
}
function nextRecordId(prefix: string, records: readonly { id: string }[], start = 1001) {
  const pattern = new RegExp(`^${prefix}-(\\d+)$`);
  let max = start - 1;
  for (const record of records) {
    const match = pattern.exec(record.id);
    if (match?.[1]) {
      const value = Number.parseInt(match[1], 10);
      if (Number.isFinite(value) && value > max) max = value;
    }
  }
  return `${prefix}-${max + 1}`;
}
export function addComplaint(
  state: StudentState,
  input: Omit<Complaint, "id" | "date" | "status" | "updates" | "studentName" | "studentId">,
  now: string,
): StudentState {
  const complaint: Complaint = {
    ...input,
    id: nextRecordId("CMP", state.complaints),
    date: now,
    status: "Submitted",
    studentName: student.name,
    studentId: student.studentId,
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
export function escalateComplaint(
  state: StudentState,
  id: string,
  now: string,
  reason = "",
): StudentState {
  const given = reason.trim();
  return {
    ...state,
    complaints: state.complaints.map((c) =>
      c.id === id && c.status !== "Resolved" && c.status !== "Escalated"
        ? {
            ...c,
            status: "Escalated",
            escalationReason: given || "No reason was given by the student.",
            updates: [
              ...c.updates,
              {
                date: now,
                text: given
                  ? `Escalated by the student for warden review. Reason: ${given}`
                  : "Escalated by the student for warden review.",
              },
            ],
          }
        : c,
    ),
  };
}
export function addLaundry(state: StudentState, machine: number, now: string): StudentState {
  if (
    !(laundryMachines as readonly number[]).includes(machine) ||
    !machineAvailable(state, machine)
  )
    return state;
  const booking: Laundry = {
    id: nextRecordId("LND", state.laundry),
    machine,
    start: now,
    end: new Date(new Date(now).getTime() + 45 * 60000).toISOString(),
    collected: false,
    reminder: true,
    studentName: student.name,
    studentId: student.studentId,
  };
  return { ...state, laundry: [booking, ...state.laundry] };
}
export function collectLaundry(state: StudentState, id: string, now: string): StudentState {
  return {
    ...state,
    laundry: state.laundry.map((l) =>
      l.id === id && new Date(now) >= new Date(l.end)
        ? { ...l, collected: true, collectedAt: now }
        : l,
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
      {
        ...input,
        id: nextRecordId("MNT", state.maintenance),
        date: now,
        status: "Submitted",
        studentName: student.name,
        studentId: student.studentId,
        remarks: [],
      },
      ...state.maintenance,
    ],
  };
}
// Admin/warden actions. Every change is written to the record's timeline so the student sees it.
export type AdminChange = { status?: Status; assignedTo?: string; message?: string };
function applyAdminChange(
  record: { status: Status; assignedTo?: string },
  change: AdminChange,
  now: string,
  messageLabel: string,
) {
  const notes: Update[] = [];
  const hasAssigneeChange = change.assignedTo !== undefined;
  const assignee = change.assignedTo?.trim() ?? "";
  const removedAssignment = hasAssigneeChange && !assignee && Boolean(record.assignedTo);
  const reassigned = hasAssigneeChange && Boolean(assignee) && assignee !== record.assignedTo;
  let status = change.status ?? record.status;
  if (removedAssignment) {
    notes.push({
      date: now,
      text: `Assignment removed (was ${record.assignedTo}).`,
      from: "warden",
    });
  } else if (reassigned) {
    notes.push({ date: now, text: `Assigned to ${assignee}.`, from: "warden" });
    if (!change.status && record.status === "Submitted") status = "Assigned";
  }
  if (status !== record.status)
    notes.push({ date: now, text: `Status updated to ${status}.`, from: "warden" });
  const message = change.message?.trim();
  if (message) notes.push({ date: now, text: `${messageLabel}: ${message}`, from: "warden" });
  return {
    status,
    notes,
    removedAssignment,
    ...(reassigned && assignee ? { assignedTo: assignee } : {}),
  };
}
export function manageComplaint(
  state: StudentState,
  id: string,
  change: AdminChange,
  now: string,
): StudentState {
  return {
    ...state,
    complaints: state.complaints.map((c) => {
      if (c.id !== id) return c;
      const { notes, removedAssignment, ...next } = applyAdminChange(
        c,
        change,
        now,
        "Warden response",
      );
      if (!notes.length) return c;
      if (removedAssignment) {
        const { assignedTo: _removed, ...rest } = c;
        return { ...rest, ...next, updates: [...c.updates, ...notes] };
      }
      return { ...c, ...next, updates: [...c.updates, ...notes] };
    }),
  };
}
export function manageMaintenance(
  state: StudentState,
  id: string,
  change: AdminChange,
  now: string,
): StudentState {
  return {
    ...state,
    maintenance: state.maintenance.map((m) => {
      if (m.id !== id) return m;
      const { notes, removedAssignment, ...next } = applyAdminChange(
        m,
        change,
        now,
        "Warden remark",
      );
      if (!notes.length) return m;
      if (removedAssignment) {
        const { assignedTo: _removed, ...rest } = m;
        return { ...rest, ...next, remarks: [...m.remarks, ...notes] };
      }
      return { ...m, ...next, remarks: [...m.remarks, ...notes] };
    }),
  };
}
export function setLaundryCollected(
  state: StudentState,
  id: string,
  collected: boolean,
  now: string,
): StudentState {
  const target = state.laundry.find((l) => l.id === id);
  if (!target || target.collected === collected) return state;
  // Reopening a session would double-book a machine someone else has since reserved.
  if (!collected && !machineAvailable(state, target.machine)) return state;
  return {
    ...state,
    laundry: state.laundry.map((l) => {
      if (l.id !== id) return l;
      if (collected) return { ...l, collected: true, collectedAt: now };
      return {
        id: l.id,
        machine: l.machine,
        start: l.start,
        end: l.end,
        reminder: l.reminder,
        studentName: l.studentName,
        studentId: l.studentId,
        collected: false,
      };
    }),
  };
}
export function maintenanceTimeline(request: Maintenance): Update[] {
  return [{ date: request.date, text: "Maintenance request submitted." }, ...request.remarks].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );
}
export function recentActivity(
  state: StudentState,
  limit = 6,
  viewer: "student" | "warden" = "warden",
) {
  return [
    ...state.complaints.flatMap((c) =>
      c.updates.map((u) => ({ id: c.id, title: c.title, text: u.text, date: u.date })),
    ),
    ...state.maintenance.flatMap((m) => [
      {
        id: m.id,
        title: `${m.category} request`,
        text:
          viewer === "student"
            ? "Maintenance request submitted."
            : `Maintenance request submitted by ${m.studentName}.`,
        date: m.date,
      },
      ...m.remarks.map((r) => ({
        id: m.id,
        title: `${m.category} request`,
        text: r.text,
        date: r.date,
      })),
    ]),
    ...state.laundry.flatMap((l) => [
      {
        id: l.id,
        title: `Machine ${l.machine}`,
        text:
          viewer === "student"
            ? "Laundry session registered."
            : `Laundry session registered by ${l.studentName}.`,
        date: l.start,
      },
      ...(l.collectedAt
        ? [
            {
              id: l.id,
              title: `Machine ${l.machine}`,
              text: viewer === "student" ? "Laundry collected." : "Laundry marked as collected.",
              date: l.collectedAt,
            },
          ]
        : []),
    ]),
  ]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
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

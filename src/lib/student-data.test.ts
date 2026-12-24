import { describe, expect, it } from "vitest";
import {
  PROTOTYPE_STORAGE_KEY,
  parsePrototypeData,
  restorePrototypeData,
  savePrototypeData,
} from "./prototype-storage";
import {
  addComplaint,
  addLaundry,
  addMaintenance,
  collectLaundry,
  complaintCategories,
  complaintIdentity,
  dashboardCounts,
  escalateComplaint,
  filterComplaints,
  initialStudentData,
  isActiveComplaint,
  laundryMachines,
  machineAvailable,
  maintenanceCategories,
  statuses,
  admin,
  adminCounts,
  demoStudents,
  maintenanceTimeline,
  manageComplaint,
  manageMaintenance,
  ownRecords,
  recentActivity,
  setLaundryCollected,
  student,
  visibleLaundrySessions,
} from "./student-data";
const own = (state: ReturnType<typeof initialStudentData>) => ownRecords(state, student.studentId);
const now = "2026-12-10T12:00:00Z";
describe("DORMLY student prototype rules", () => {
  it("supports the specified complaint categories", () => {
    expect([...complaintCategories]).toEqual([
      "Food and Mess",
      "Hostel Cleanliness",
      "Warden / Staff Behaviour",
      "Security and Safety",
      "Noise and Disturbance",
      "Hostel Rules and Administration",
      "Wi-Fi and Internet",
      "Other Complaints",
    ]);
  });
  it("supports every specified tracking status", () => {
    expect([...statuses]).toEqual([
      "Submitted",
      "Assigned",
      "In Progress",
      "Responded",
      "Resolved",
      "Escalated",
    ]);
  });
  it("supports the specified maintenance categories", () => {
    expect([...maintenanceCategories]).toEqual([
      "Electrical Issues",
      "Plumbing and Water Supply",
      "Furniture Repairs",
      "Door and Window Repairs",
      "Bathroom Repairs",
      "Air Conditioning and Fans",
      "Washing Machine Issues",
      "Other Repairs",
    ]);
  });
  it("saves new category options while preserving historical record categories unchanged", () => {
    const initial = initialStudentData();
    const withComplaint = addComplaint(
      initial,
      {
        title: "Mess dinner quality",
        category: "Food and Mess",
        description: "Food served cold.",
        anonymous: false,
      },
      now,
    );
    const withBoth = addMaintenance(
      withComplaint,
      { category: "Door and Window Repairs", description: "Latch loose." },
      now,
    );
    expect(withBoth.complaints[0]?.category).toBe("Food and Mess");
    expect(withBoth.maintenance[0]?.category).toBe("Door and Window Repairs");
    expect(withBoth.complaints.find((c) => c.id === "CMP-1001")?.category).toBe("Other");
    expect(withBoth.maintenance.find((m) => m.id === "MNT-1001")?.category).toBe("Plumbing");
    const restored = parsePrototypeData(JSON.stringify(withBoth));
    expect(restored?.complaints[0]?.category).toBe("Food and Mess");
    expect(restored?.maintenance[0]?.category).toBe("Door and Window Repairs");
    expect(restored?.complaints.find((c) => c.id === "CMP-1001")?.category).toBe("Other");
    expect(restored?.maintenance.find((m) => m.id === "MNT-1001")?.category).toBe("Plumbing");
  });
  it("submits a complaint with a unique ID, Submitted status, and timeline", () => {
    const data = addComplaint(
      initialStudentData(),
      { title: "Test issue", category: "Wi-Fi", description: "No connection", anonymous: false },
      now,
    );
    const c = data.complaints[0];
    expect(c?.id).toBe("CMP-1009");
    expect(c?.status).toBe("Submitted");
    expect(c?.updates[0]?.date).toBe(now);
  });
  it("masks anonymous identity for students but retains it for the warden", () => {
    const c = addComplaint(
      initialStudentData(),
      { title: "Sensitive issue", category: "Security", description: "A concern", anonymous: true },
      now,
    ).complaints[0];
    if (!c) throw new Error("Complaint missing");
    expect(complaintIdentity(c, "student")).toBe("Anonymous student");
    expect(complaintIdentity(c, "warden")).toBe("STUDENT");
  });
  it("shows named student identity on named complaints", () => {
    const c = own(initialStudentData()).complaints[0];
    if (!c) throw new Error("Complaint missing");
    expect(complaintIdentity(c, "student")).toBe("STUDENT");
  });
  it("adds escalation status and an update without modifying resolved complaints", () => {
    const data = escalateComplaint(initialStudentData(), "CMP-1006", now);
    expect(data.complaints.find((c) => c.id === "CMP-1006")?.status).toBe("Escalated");
    expect(data.complaints.find((c) => c.id === "CMP-1006")?.updates.at(-1)?.date).toBe(now);
    expect(
      escalateComplaint(data, "CMP-1004", now).complaints.find((c) => c.id === "CMP-1004")?.status,
    ).toBe("Resolved");
  });
  it("keeps counts in sync with submitted complaints and active laundry", () => {
    expect(dashboardCounts(own(initialStudentData()))).toEqual({
      total: 6,
      pending: 5,
      resolved: 1,
      laundry: 1,
    });
    expect(
      dashboardCounts(
        own(
          addComplaint(
            initialStudentData(),
            { title: "Issue", category: "Other", description: "Details", anonymous: false },
            now,
          ),
        ),
      ).total,
    ).toBe(7);
  });
  it("registers a machine with an expected 45-minute completion time", () => {
    const data = addLaundry(initialStudentData(), 1, now);
    expect(data.laundry[0]?.machine).toBe(1);
    expect(data.laundry[0]?.start).toBe(now);
    expect(data.laundry[0]?.end).toBe("2026-12-10T12:45:00.000Z");
  });
  it("rejects a second session for a reserved machine", () => {
    const data = initialStudentData();
    expect(machineAvailable(data, 2)).toBe(false);
    expect(addLaundry(data, 2, now)).toBe(data);
  });
  it("does not collect before completion and frees the machine on collection", () => {
    const data = addLaundry(initialStudentData(), 1, now);
    const id = data.laundry[0]?.id;
    if (!id) throw new Error("Booking missing");
    expect(collectLaundry(data, id, now).laundry[0]?.collected).toBe(false);
    const collected = collectLaundry(data, id, "2026-12-10T12:46:00Z");
    expect(collected.laundry[0]?.collected).toBe(true);
    expect(machineAvailable(collected, 1)).toBe(true);
  });
  it("creates maintenance requests with Submitted status and optional photo", () => {
    const data = addMaintenance(
      initialStudentData(),
      {
        category: "Furniture",
        description: "Broken chair",
        attachment: { name: "chair.png", url: "data:image/png;base64,example" },
      },
      now,
    );
    expect(data.maintenance[0]?.id).toBe("MNT-1003");
    expect(data.maintenance[0]?.status).toBe("Submitted");
    expect(data.maintenance[0]?.attachment?.name).toBe("chair.png");
  });
});
describe("DORMLY shared admin and student records", () => {
  it("shows a student's new complaint to the admin with the real identity", () => {
    const data = addComplaint(
      initialStudentData(),
      { title: "Private issue", category: "Security", description: "Details", anonymous: true },
      now,
    );
    const c = data.complaints.find((item) => item.title === "Private issue");
    if (!c) throw new Error("Complaint missing");
    expect(c.anonymous).toBe(true);
    expect(complaintIdentity(c, "warden")).toBe("STUDENT");
    expect(adminCounts(data).total).toBe(9);
  });
  it("keeps other students' records out of the student's own view", () => {
    const mine = own(initialStudentData());
    expect(mine.complaints).toHaveLength(6);
    expect(mine.complaints.every((c) => c.studentId === student.studentId)).toBe(true);
    expect(mine.maintenance).toHaveLength(1);
    expect(mine.laundry).toHaveLength(1);
  });
  it("shows the admin's status change and response in the student's complaint", () => {
    const data = manageComplaint(
      initialStudentData(),
      "CMP-1005",
      { status: "Responded", message: "Housekeeping will clean the room today." },
      now,
    );
    const c = own(data).complaints.find((item) => item.id === "CMP-1005");
    expect(c?.status).toBe("Responded");
    expect(c?.updates.at(-1)?.text).toBe(
      "Warden response: Housekeeping will clean the room today.",
    );
  });
  it("moves a Submitted complaint to Assigned when the admin assigns it", () => {
    const data = manageComplaint(
      initialStudentData(),
      "CMP-1005",
      { assignedTo: "Housekeeping team" },
      now,
    );
    const c = data.complaints.find((item) => item.id === "CMP-1005");
    expect(c?.assignedTo).toBe("Housekeeping team");
    expect(c?.status).toBe("Assigned");
  });
  it("leaves a complaint untouched when the admin changes nothing", () => {
    const data = initialStudentData();
    const before = data.complaints.find((item) => item.id === "CMP-1006");
    const after = manageComplaint(data, "CMP-1006", { status: "In Progress" }, now).complaints.find(
      (item) => item.id === "CMP-1006",
    );
    expect(after).toBe(before);
  });
  it("counts escalated complaints and pending maintenance for the admin", () => {
    const data = escalateComplaint(initialStudentData(), "CMP-1006", now, "No progress in days");
    expect(adminCounts(data)).toEqual({
      total: 8,
      pending: 7,
      resolved: 1,
      escalated: 2,
      pendingMaintenance: 2,
      activeLaundry: 2,
    });
    expect(data.complaints.find((c) => c.id === "CMP-1006")?.escalationReason).toBe(
      "No progress in days",
    );
  });
  it("shows the admin's maintenance status and remark to the student", () => {
    const submitted = addMaintenance(
      initialStudentData(),
      { category: "Electrical", description: "Socket sparks" },
      now,
    );
    const data = manageMaintenance(
      submitted,
      "MNT-1003",
      { status: "In Progress", assignedTo: "Electrical maintenance", message: "Visit at 4 pm." },
      now,
    );
    const m = own(data).maintenance.find((item) => item.id === "MNT-1003");
    expect(m?.status).toBe("In Progress");
    expect(m?.assignedTo).toBe("Electrical maintenance");
    expect(m?.remarks.at(-1)?.text).toBe("Warden remark: Visit at 4 pm.");
  });
  it("frees the machine for students when the admin marks laundry collected", () => {
    const data = setLaundryCollected(initialStudentData(), "LND-1001", true, now);
    expect(own(data).laundry[0]?.collected).toBe(true);
    expect(machineAvailable(data, 2)).toBe(true);
  });
  it("does not reopen a session once the machine is reserved again", () => {
    const collected = setLaundryCollected(initialStudentData(), "LND-1001", true, now);
    const rebooked = addLaundry(collected, 2, now);
    expect(setLaundryCollected(rebooked, "LND-1001", false, now)).toBe(rebooked);
    expect(setLaundryCollected(collected, "LND-1001", false, now).laundry.at(-1)?.collected).toBe(
      false,
    );
  });
  it("removes an existing complaint or maintenance assignment and records it in the timeline", () => {
    const unassignedComplaint = manageComplaint(
      initialStudentData(),
      "CMP-1006",
      { assignedTo: "" },
      now,
    ).complaints.find((c) => c.id === "CMP-1006");
    expect(unassignedComplaint?.assignedTo).toBeUndefined();
    expect(unassignedComplaint?.updates.at(-1)).toEqual({
      date: now,
      text: "Assignment removed (was IT support team).",
      from: "warden",
    });

    const unassignedMaintenance = manageMaintenance(
      initialStudentData(),
      "MNT-1001",
      { assignedTo: "" },
      now,
    ).maintenance.find((m) => m.id === "MNT-1001");
    expect(unassignedMaintenance?.assignedTo).toBeUndefined();
    expect(unassignedMaintenance?.remarks.at(-1)).toEqual({
      date: now,
      text: "Assignment removed (was Plumbing team).",
      from: "warden",
    });
  });
  it("generates unique IDs without colliding after record deletion", () => {
    const base = initialStudentData();
    const withDeleted = {
      complaints: base.complaints.filter((c) => c.id !== "CMP-1005"),
      maintenance: base.maintenance.filter((m) => m.id !== "MNT-1001"),
      laundry: base.laundry.filter((l) => l.id !== "LND-1001"),
    };
    expect(
      addComplaint(
        withDeleted,
        { title: "After delete", category: "Other", description: "Details", anonymous: false },
        now,
      ).complaints[0]?.id,
    ).toBe("CMP-1009");
    expect(
      addMaintenance(withDeleted, { category: "Other", description: "Details" }, now).maintenance[0]
        ?.id,
    ).toBe("MNT-1003");
    expect(addLaundry(withDeleted, 1, now).laundry[0]?.id).toBe("LND-1003");
  });
  it("reports collectedAt and maintenance remarks in student recent activity", () => {
    const collectedAt = "2026-12-10T13:00:00Z";
    const remarkAt = "2026-12-10T12:30:00Z";
    let state = setLaundryCollected(initialStudentData(), "LND-1001", true, collectedAt);
    state = manageMaintenance(
      state,
      "MNT-1001",
      { message: "Technician scheduled for tomorrow." },
      remarkAt,
    );
    const items = recentActivity(own(state), 5, "student");
    expect(items[0]).toMatchObject({
      id: "LND-1001",
      text: "Laundry collected.",
      date: collectedAt,
    });
    expect(items.some((i) => i.id === "MNT-1001" && i.text.includes("Technician scheduled"))).toBe(
      true,
    );
  });
  it("uses the updated student profile details and College Hostel name across records", () => {
    expect(student.name).toBe("STUDENT");
    expect(student.year).toBe("1st Year");
    expect(student.course).toBe("B.E. in Computer Science and Business Systems (CSBS)");
    expect(student.hostel).toBe("College Hostel");
    expect(student.warden).toBe("Mr. Arjun Mehta");
    expect(admin.name).toBe("Mr. Arjun Mehta");
    expect(admin.hostel).toBe("College Hostel");
    expect(demoStudents.every((s) => s.hostel === "College Hostel")).toBe(true);
    expect(demoStudents.every((s) => s.warden === "Mr. Arjun Mehta")).toBe(true);
  });
  it("builds a chronological maintenance timeline and hides other students' maintenance requests", () => {
    const mine = own(initialStudentData());
    expect(mine.maintenance.some((m) => m.id === "MNT-1002")).toBe(false);
    expect(mine.maintenance.some((m) => m.id === "MNT-1001")).toBe(true);

    const withStatus = manageMaintenance(
      initialStudentData(),
      "MNT-1001",
      { status: "In Progress" },
      "2026-12-10T10:00:00Z",
    );
    const updated = manageMaintenance(
      withStatus,
      "MNT-1001",
      { message: "Parts ordered." },
      "2026-12-10T11:00:00Z",
    ).maintenance.find((m) => m.id === "MNT-1001");
    if (!updated) throw new Error("Maintenance request missing");
    // Ensure sorting handles out-of-order entries chronologically.
    const timeline = maintenanceTimeline({
      ...updated,
      remarks: [...updated.remarks].reverse(),
    });
    expect(timeline.map((item) => item.date)).toEqual([
      "2026-12-09T10:00:00Z",
      "2026-12-09T12:00:00Z",
      "2026-12-10T10:00:00Z",
      "2026-12-10T11:00:00Z",
    ]);
    expect(timeline[0]?.text).toBe("Maintenance request submitted.");
    expect(timeline.at(-1)?.text).toBe("Warden remark: Parts ordered.");
  });
  it("moves resolved complaints out of active lists into history and updates both dashboard counts dynamically", () => {
    const initial = initialStudentData();
    const initialStudent = dashboardCounts(own(initial));
    const initialAdmin = adminCounts(initial);

    // Baseline invariant: Total = Active (pending) + Resolved.
    expect(initialStudent.total).toBe(initialStudent.pending + initialStudent.resolved);
    expect(initialAdmin.total).toBe(initialAdmin.pending + initialAdmin.resolved);
    expect(initialStudent.total).toBe(6);
    expect(initialAdmin.total).toBe(8);

    // 1. Submitting a new complaint increases total and active counts; maintenance/laundry do not.
    let state = addComplaint(
      initial,
      {
        title: "Hallway light flickering",
        category: "Other Complaints",
        description: "Near room B-204.",
        anonymous: false,
      },
      now,
    );
    state = addMaintenance(
      state,
      { category: "Electrical Issues", description: "Fan knob broken." },
      now,
    );
    state = addLaundry(state, 1, now);
    expect(dashboardCounts(own(state))).toMatchObject({
      total: initialStudent.total + 1,
      pending: initialStudent.pending + 1,
      resolved: initialStudent.resolved,
    });
    expect(adminCounts(state)).toMatchObject({
      total: initialAdmin.total + 1,
      pending: initialAdmin.pending + 1,
      resolved: initialAdmin.resolved,
    });

    // 2. Resolving a complaint decreases active, increases resolved, and keeps total unchanged.
    const resolvedState = manageComplaint(
      state,
      "CMP-1009",
      { status: "Resolved", message: "Bulb replaced by electrician." },
      "2026-12-10T14:00:00Z",
    );
    const afterResolveStudent = dashboardCounts(own(resolvedState));
    const afterResolveAdmin = adminCounts(resolvedState);
    expect(afterResolveStudent).toMatchObject({
      total: initialStudent.total + 1,
      pending: initialStudent.pending,
      resolved: initialStudent.resolved + 1,
    });
    expect(afterResolveAdmin).toMatchObject({
      total: initialAdmin.total + 1,
      pending: initialAdmin.pending,
      resolved: initialAdmin.resolved + 1,
    });
    expect(afterResolveStudent.total).toBe(
      afterResolveStudent.pending + afterResolveStudent.resolved,
    );
    expect(afterResolveAdmin.total).toBe(afterResolveAdmin.pending + afterResolveAdmin.resolved);

    // 3. Resolved complaints leave active lists; escalated complaints stay in active lists.
    const studentActive = filterComplaints(own(resolvedState).complaints, "Active");
    const adminActive = filterComplaints(resolvedState.complaints, "Active");
    expect(studentActive.some((c) => c.id === "CMP-1009")).toBe(false);
    expect(adminActive.some((c) => c.id === "CMP-1009")).toBe(false);
    expect(studentActive.every(isActiveComplaint)).toBe(true);
    expect(adminActive.every(isActiveComplaint)).toBe(true);
    expect(adminActive.some((c) => c.status === "Escalated")).toBe(true);

    // 4. Resolved complaints remain in history with complete timeline and resolution remarks.
    const studentHistory = filterComplaints(own(resolvedState).complaints, "Resolved");
    const adminHistory = filterComplaints(resolvedState.complaints, "Resolved");
    const resolvedRecord = studentHistory.find((c) => c.id === "CMP-1009");
    expect(resolvedRecord?.updates.at(-1)?.text).toBe(
      "Warden response: Bulb replaced by electrician.",
    );
    expect(adminHistory.some((c) => c.id === "CMP-1009")).toBe(true);

    // 5. Reopening a resolved complaint moves it back to active and updates counts.
    const reopenedState = manageComplaint(
      resolvedState,
      "CMP-1009",
      { status: "In Progress", message: "Flickering returned." },
      "2026-12-10T15:00:00Z",
    );
    expect(dashboardCounts(own(reopenedState))).toMatchObject({
      total: initialStudent.total + 1,
      pending: initialStudent.pending + 1,
      resolved: initialStudent.resolved,
    });
    expect(adminCounts(reopenedState)).toMatchObject({
      total: initialAdmin.total + 1,
      pending: initialAdmin.pending + 1,
      resolved: initialAdmin.resolved,
    });
    expect(
      filterComplaints(own(reopenedState).complaints, "Active").some((c) => c.id === "CMP-1009"),
    ).toBe(true);
    expect(
      filterComplaints(reopenedState.complaints, "Resolved").some((c) => c.id === "CMP-1009"),
    ).toBe(false);

    // 6. Existing localStorage records remain compatible with resolved/active filtering and counts.
    const saved = new Map<string, string>();
    const store = {
      getItem: (key: string) => saved.get(key) ?? null,
      setItem: (key: string, value: string) => {
        saved.set(key, value);
      },
    };
    expect(savePrototypeData(store, resolvedState)).toBe("");
    const restored = restorePrototypeData(store).data;
    expect(restored.complaints.find((c) => c.id === "CMP-1009")?.status).toBe("Resolved");
    expect(dashboardCounts(own(restored))).toEqual(afterResolveStudent);
    expect(adminCounts(restored)).toEqual(afterResolveAdmin);

    // 7. Resetting demo data recalculates all statistics cleanly.
    expect(savePrototypeData(store, initialStudentData())).toBe("");
    expect(saved.get(PROTOTYPE_STORAGE_KEY)).toBeDefined();
    const afterReset = restorePrototypeData(store).data;
    expect(dashboardCounts(own(afterReset))).toEqual(initialStudent);
    expect(adminCounts(afterReset)).toEqual(initialAdmin);
  });
  it("scopes complaint filtering and statistics separately for Student vs Admin", () => {
    const state = manageComplaint(
      initialStudentData(),
      "CMP-1008", // Belongs to another student (Ananya Verma)
      { status: "Resolved", message: "Tap fixed." },
      now,
    );
    // Resolving another student's complaint affects Admin counts only, not the logged-in student's.
    expect(dashboardCounts(own(state))).toMatchObject({ total: 6, pending: 5, resolved: 1 });
    expect(adminCounts(state)).toMatchObject({ total: 8, pending: 6, resolved: 2 });
    expect(filterComplaints(own(state).complaints, "All", "CMP-1008")).toHaveLength(0);
    expect(filterComplaints(state.complaints, "Resolved", "CMP-1008", true)).toHaveLength(1);
    expect(filterComplaints(state.complaints, "Active", "Ananya", true)).toHaveLength(0);
  });
  it("shows Machine 4 and every reserved machine in student laundry sessions while preserving privacy and sync", () => {
    const initial = initialStudentData();

    // Baseline: Machine 2 (own) and Machine 4 (another resident) are both Reserved and listed.
    expect(laundryMachines).toEqual([1, 2, 3, 4]);
    expect(machineAvailable(initial, 4)).toBe(false);
    const baselineSessions = visibleLaundrySessions(initial, student.studentId);
    expect(baselineSessions.map((l) => l.machine)).toEqual([2, 4]);
    expect(baselineSessions.find((l) => l.id === "LND-1002")).toMatchObject({
      machine: 4,
      collected: false,
    });
    // ownRecords still keeps other students' laundry records private.
    expect(own(initial).laundry.map((l) => l.id)).toEqual(["LND-1001"]);

    // Booking Machines 1 and 3 shows all four active machines consistently in order.
    const withOne = addLaundry(initial, 1, now);
    const allFour = addLaundry(withOne, 3, now);
    expect(visibleLaundrySessions(allFour, student.studentId).map((l) => l.machine)).toEqual([
      1, 2, 3, 4,
    ]);
    expect(laundryMachines.every((m) => !machineAvailable(allFour, m))).toBe(true);

    // Admin marks Machine 4 collected -> becomes Available and leaves student sessions view.
    const machine4Collected = setLaundryCollected(
      allFour,
      "LND-1002",
      true,
      "2026-12-10T13:00:00Z",
    );
    expect(machineAvailable(machine4Collected, 4)).toBe(true);
    expect(
      visibleLaundrySessions(machine4Collected, student.studentId).map((l) => l.machine),
    ).toEqual([1, 2, 3]);

    // Admin reopens Machine 4 -> becomes Reserved again and reappears in student sessions view.
    const reopened = setLaundryCollected(
      machine4Collected,
      "LND-1002",
      false,
      "2026-12-10T13:05:00Z",
    );
    expect(machineAvailable(reopened, 4)).toBe(false);
    expect(visibleLaundrySessions(reopened, student.studentId).map((l) => l.machine)).toEqual([
      1, 2, 3, 4,
    ]);

    // Student collecting their own Machine 2 frees Machine 2 while keeping it in their own history.
    const ownCollected = collectLaundry(reopened, "LND-1001", "2026-12-10T13:10:00Z");
    expect(machineAvailable(ownCollected, 2)).toBe(true);
    const afterOwnCollect = visibleLaundrySessions(ownCollected, student.studentId);
    expect(afterOwnCollect.slice(0, 3).map((l) => l.machine)).toEqual([1, 3, 4]);
    expect(afterOwnCollect.at(-1)).toMatchObject({ id: "LND-1001", machine: 2, collected: true });

    // Removing/cancelling an active reservation frees Machine 4 and removes it from the list.
    const cancelled = {
      ...ownCollected,
      laundry: ownCollected.laundry.filter((l) => l.id !== "LND-1002"),
    };
    expect(machineAvailable(cancelled, 4)).toBe(true);
    expect(visibleLaundrySessions(cancelled, student.studentId).some((l) => l.machine === 4)).toBe(
      false,
    );
  });
});

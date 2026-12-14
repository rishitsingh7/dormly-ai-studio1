import { describe, expect, it } from "vitest";
import {
  addComplaint,
  addLaundry,
  addMaintenance,
  collectLaundry,
  complaintCategories,
  complaintIdentity,
  dashboardCounts,
  escalateComplaint,
  initialStudentData,
  machineAvailable,
  maintenanceCategories,
  statuses,
} from "./student-data";
const now = "2026-12-10T12:00:00Z";
describe("DORMLY student prototype rules", () => {
  it("supports the specified six complaint categories", () => {
    expect([...complaintCategories]).toEqual([
      "Cleanliness",
      "Water Supply",
      "Electricity",
      "Wi-Fi",
      "Security",
      "Other",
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
      "Electrical",
      "Plumbing",
      "Furniture",
      "Wi-Fi",
      "Other",
    ]);
  });
  it("submits a complaint with a unique ID, Submitted status, and timeline", () => {
    const data = addComplaint(
      initialStudentData(),
      { title: "Test issue", category: "Wi-Fi", description: "No connection", anonymous: false },
      now,
    );
    const c = data.complaints[0];
    expect(c?.id).toBe("CMP-1007");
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
    expect(complaintIdentity(c, "warden")).toBe("Rishit Singh");
  });
  it("shows named student identity on named complaints", () => {
    const c = initialStudentData().complaints[0];
    if (!c) throw new Error("Complaint missing");
    expect(complaintIdentity(c, "student")).toBe("Rishit Singh");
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
    expect(dashboardCounts(initialStudentData())).toEqual({
      total: 6,
      pending: 5,
      resolved: 1,
      laundry: 1,
    });
    expect(
      dashboardCounts(
        addComplaint(
          initialStudentData(),
          { title: "Issue", category: "Other", description: "Details", anonymous: false },
          now,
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
    expect(data.maintenance[0]?.id).toBe("MNT-1002");
    expect(data.maintenance[0]?.status).toBe("Submitted");
    expect(data.maintenance[0]?.attachment?.name).toBe("chair.png");
  });
});

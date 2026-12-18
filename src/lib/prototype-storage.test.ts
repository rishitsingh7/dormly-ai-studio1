import { describe, expect, it } from "vitest";
import { PROTOTYPE_STORAGE_KEY, parsePrototypeData, restorePrototypeData, savePrototypeData } from "./prototype-storage";
import { initialStudentData, addComplaint, escalateComplaint, manageComplaint, addMaintenance, manageMaintenance, addLaundry, setLaundryCollected, ownRecords, student, recentActivity } from "./student-data";

function storage() {
  const values = new Map<string, string>();
  return { values, getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, value); } };
}
describe("persistent shared demo records", () => {
  it("initializes sample data only when no saved records exist", () => {
    const store = storage();
    expect(restorePrototypeData(store).data).toEqual(initialStudentData());
    expect(store.getItem(PROTOTYPE_STORAGE_KEY)).not.toBeNull();
    const empty = { complaints: [], maintenance: [], laundry: [] };
    savePrototypeData(store, empty);
    expect(restorePrototypeData(store).data).toEqual(empty);
  });
  it("restores complaints, identity, attachments, escalation, assignments, status and responses exactly", () => {
    const store = storage();
    const now = "2026-12-17T09:54:00Z";
    let data = addComplaint(initialStudentData(), {
      title: "Persistent complaint", category: "Wi-Fi", description: "Lost connection",
      anonymous: true, attachment: { name: "photo.png", url: "data:image/png;base64,AA==" },
    }, now);
    data = escalateComplaint(data, "CMP-1009", now, "Still disconnected");
    data = manageComplaint(data, "CMP-1009", { assignedTo: "IT support team", status: "In Progress", message: "Investigating" }, now);
    expect(savePrototypeData(store, data)).toBe("");
    const restored = restorePrototypeData(store).data;
    expect(restored).toEqual(data);
    expect(restored.complaints[0]).toMatchObject({ id: "CMP-1009", date: now, anonymous: true,
      studentId: student.studentId, escalationReason: "Still disconnected", status: "In Progress" });
    expect(ownRecords(restored, student.studentId).complaints[0]).toEqual(restored.complaints[0]);
    expect(recentActivity(restored)).toEqual(recentActivity(data));
    expect(restorePrototypeData(store).data.complaints).toHaveLength(9);
  });
  it("retains maintenance remarks and laundry collection after repeated reloads", () => {
    const store = storage();
    const now = "2026-12-17T10:00:00Z";
    let data = addMaintenance(initialStudentData(), { category: "Furniture", description: "Desk broken" }, now);
    data = manageMaintenance(data, "MNT-1003", { status: "Resolved", message: "Repaired", assignedTo: "Housekeeping team" }, now);
    data = addLaundry(data, 1, now);
    data = setLaundryCollected(data, "LND-1003", true, "2026-12-17T11:00:00Z");
    savePrototypeData(store, data);
    for (let i = 0; i < 3; i++) expect(restorePrototypeData(store).data).toEqual(data);
  });
  it("safely rejects malformed JSON, missing fields, invalid dates and duplicate IDs without overwriting", () => {
    const duplicate = initialStudentData();
    duplicate.complaints.push(duplicate.complaints[0]!);
    const badDate = initialStudentData();
    badDate.complaints[0]!.date = "not a date";
    for (const raw of ["broken json", "null", "{}", JSON.stringify(duplicate), JSON.stringify(badDate)]) {
      const store = storage();
      store.setItem(PROTOTYPE_STORAGE_KEY, raw);
      expect(parsePrototypeData(raw)).toBeNull();
      expect(restorePrototypeData(store).warning).not.toBe("");
      expect(store.getItem(PROTOTYPE_STORAGE_KEY)).toBe(raw);
    }
  });
  it("reports blocked or full storage and leaves the last saved copy intact", () => {
    const store = storage();
    savePrototypeData(store, initialStudentData());
    const original = store.getItem(PROTOTYPE_STORAGE_KEY);
    const blocked = { getItem: store.getItem, setItem: () => { throw new Error("QuotaExceededError"); } };
    expect(savePrototypeData(blocked, { complaints: [], maintenance: [], laundry: [] })).toContain("could not be saved");
    expect(store.getItem(PROTOTYPE_STORAGE_KEY)).toBe(original);
    expect(restorePrototypeData({ getItem: () => { throw new Error("SecurityError"); }, setItem: store.setItem }).warning).toContain("unavailable");
  });
  it("reset writes original demo records only and preserves unrelated storage", () => {
    const store = storage();
    store.setItem("unrelated.setting", "keep");
    savePrototypeData(store, { complaints: [], maintenance: [], laundry: [] });
    savePrototypeData(store, initialStudentData());
    expect(restorePrototypeData(store).data).toEqual(initialStudentData());
    expect(store.getItem("unrelated.setting")).toBe("keep");
    expect(store.values.size).toBe(2);
  });
});
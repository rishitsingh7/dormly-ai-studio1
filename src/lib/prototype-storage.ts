import { z } from "zod";
import { initialStudentData, statuses, type StudentState } from "./student-data";

// Records only: credentials and login sessions are deliberately never serialized.
export const PROTOTYPE_STORAGE_KEY = "dormly.demo-records.v1";
const date = z.string().refine((value) => Number.isFinite(Date.parse(value)));
const attachment = z.object({
  name: z.string(),
  url: z.string().regex(/^(data:image\/(png|jpeg|webp);base64,|https:\/\/)/),
});
const update = z.object({ date, text: z.string(), from: z.literal("warden").optional() });
const identity = { studentName: z.string(), studentId: z.string().min(1) };
const record = {
  id: z.string().min(1), ...identity, date, status: z.enum(statuses),
  assignedTo: z.string().optional(), attachment: attachment.optional(),
};
const schema = z.object({
  complaints: z.array(z.object({
    ...record, title: z.string(), category: z.string(), description: z.string(),
    anonymous: z.boolean(), updates: z.array(update), escalationReason: z.string().optional(),
  })),
  maintenance: z.array(z.object({
    ...record, category: z.string(), description: z.string(), remarks: z.array(update),
  })),
  laundry: z.array(z.object({
    id: z.string().min(1), ...identity, machine: z.number().int().min(1).max(4),
    start: date, end: date, collected: z.boolean(), reminder: z.boolean(), collectedAt: date.optional(),
  })),
}).refine((state) => [state.complaints, state.maintenance, state.laundry].every(
  (records) => new Set(records.map((r) => r.id)).size === records.length,
));

export function parsePrototypeData(raw: string): StudentState | null {
  try {
    const result = schema.safeParse(JSON.parse(raw));
    // The schema validates optional properties; retain the original JSON shape.
    return result.success ? JSON.parse(raw) as StudentState : null;
  } catch {
    return null;
  }
}
type RecordStorage = Pick<Storage, "getItem" | "setItem">;
export function savePrototypeData(storage: RecordStorage, data: StudentState): string {
  try {
    storage.setItem(PROTOTYPE_STORAGE_KEY, JSON.stringify(data));
    return "";
  } catch {
    return "Your latest demo changes could not be saved in this browser. They remain available until you close or refresh this page. Browser storage may be full or blocked; try a smaller photo or allow site storage.";
  }
}
export function restorePrototypeData(storage: RecordStorage): { data: StudentState; warning: string } {
  try {
    const raw = storage.getItem(PROTOTYPE_STORAGE_KEY);
    if (raw === null) {
      const data = initialStudentData();
      return { data, warning: savePrototypeData(storage, data) };
    }
    const data = parsePrototypeData(raw);
    if (data) return { data, warning: "" };
    return {
      data: initialStudentData(),
      warning: "Saved demo records could not be read. Sample records are shown without replacing the saved copy. Your next change or a confirmed Reset Demo Data will replace it.",
    };
  } catch {
    return {
      data: initialStudentData(),
      warning: "Browser storage is unavailable. Demo changes will last only on this page until site storage is allowed.",
    };
  }
}
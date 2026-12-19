import { useMemo } from "react";
import { usePrototypeData } from "@/components/dormly/prototype-store";
import { ownRecords, student } from "@/lib/student-data";

// `data` holds only the demo student's own records; `all` is the shared set, needed where
// other residents affect the student (machine availability).
export function useStudentData() {
  const { data: all, setData, ready } = usePrototypeData();
  const data = useMemo(() => ownRecords(all, student.studentId), [all]);
  return { data, all, setData, ready };
}

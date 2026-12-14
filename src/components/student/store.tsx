import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";
import { initialStudentData, type StudentState } from "@/lib/student-data";
const StudentContext = createContext<{
  data: StudentState;
  setData: Dispatch<SetStateAction<StudentState>>;
} | null>(null);
export function StudentProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(initialStudentData);
  return <StudentContext.Provider value={{ data, setData }}>{children}</StudentContext.Provider>;
}
export function useStudentData() {
  const store = useContext(StudentContext);
  if (!store) throw new Error("Student workspace data is unavailable");
  return store;
}

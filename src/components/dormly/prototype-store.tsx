import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";
import { initialStudentData, type StudentState } from "@/lib/student-data";

// The single shared record set for the student and admin dashboards. It lives above both
// workspaces so changes survive navigation and switching demo roles; a refresh resets it.
const PrototypeContext = createContext<{
  data: StudentState;
  setData: Dispatch<SetStateAction<StudentState>>;
} | null>(null);
export function PrototypeProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(initialStudentData);
  return (
    <PrototypeContext.Provider value={{ data, setData }}>{children}</PrototypeContext.Provider>
  );
}
export function usePrototypeData() {
  const store = useContext(PrototypeContext);
  if (!store) throw new Error("Prototype data is unavailable");
  return store;
}

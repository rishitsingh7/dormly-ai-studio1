import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useCallback,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";
import { initialStudentData, type StudentState } from "@/lib/student-data";
import { restorePrototypeData, savePrototypeData, parsePrototypeData, PROTOTYPE_STORAGE_KEY } from "@/lib/prototype-storage";

// The single shared record set for the student and admin dashboards. It lives above both
// workspaces. Only demonstration records are saved; demo login remains ephemeral.
const PrototypeContext = createContext<{
  data: StudentState;
  setData: Dispatch<SetStateAction<StudentState>>;
  resetData: () => void;
  ready: boolean;
} | null>(null);
export function PrototypeProvider({ children }: { children: ReactNode }) {
  const [data, setState] = useState(initialStudentData);
  const current = useRef(data);
  const initialized = useRef(false);
  const [ready, setReady] = useState(false);
  const [warning, setWarning] = useState("");
  useEffect(() => {
    // Restore after hydration, before allowing mutations; never save SSR sample state.
    try {
      const restored = restorePrototypeData(window.localStorage);
      current.current = restored.data;
      setState(restored.data);
      setWarning(restored.warning);
    } catch {
      setWarning("Browser storage is unavailable. Demo changes will last only on this page.");
    }
    initialized.current = true;
    setReady(true);
    function synchronize(event: StorageEvent) {
      if (event.key !== PROTOTYPE_STORAGE_KEY || !event.newValue) return;
      const next = parsePrototypeData(event.newValue);
      if (!next) return;
      current.current = next;
      setState(next);
      setWarning("");
    }
    window.addEventListener("storage", synchronize);
    return () => window.removeEventListener("storage", synchronize);
  }, []);
  const setData: Dispatch<SetStateAction<StudentState>> = useCallback((action) => {
    if (!initialized.current) return;
    const next = typeof action === "function" ? action(current.current) : action;
    if (next === current.current) return;
    current.current = next;
    setState(next);
    // Save synchronously on the action, not a delayed effect after navigation or logout.
    try {
      setWarning(savePrototypeData(window.localStorage, next));
    } catch {
      setWarning("Your latest demo changes could not be saved. Browser storage is blocked; changes will last only on this page.");
    }
  }, []);
  const resetData = useCallback(() => setData(initialStudentData()), [setData]);
  return (
    <PrototypeContext.Provider value={{ data, setData, resetData, ready }}>
      {warning && <p role="alert" className="relative z-50 border-b border-border bg-gold px-5 py-3 text-sm text-gold-foreground">{warning}</p>}
      {children}
    </PrototypeContext.Provider>
  );
}
export function usePrototypeData() {
  const store = useContext(PrototypeContext);
  if (!store) throw new Error("Prototype data is unavailable");
  return store;
}

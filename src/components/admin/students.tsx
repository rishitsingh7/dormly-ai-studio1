import { useState } from "react";
import { Search, Users } from "lucide-react";
import { usePrototypeData } from "@/components/dormly/prototype-store";
import { PageHeading } from "@/components/student/common";
import { demoStudents } from "@/lib/student-data";
const years = Array.from(new Set(demoStudents.map((s) => s.year)));
export function AdminStudents() {
  const { data } = usePrototypeData();
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("All");
  const query = search.trim().toLowerCase();
  const filtered = demoStudents.filter(
    (s) =>
      (year === "All" || s.year === year) &&
      (!query ||
        `${s.name} ${s.studentId} ${s.email} ${s.hostel} ${s.room} ${s.course} ${s.year}`
          .toLowerCase()
          .includes(query)),
  );
  return (
    <main>
      <PageHeading
        eyebrow="DORMLY · ADMIN / WARDEN"
        title="Student management"
        description="Residents in this demonstration, with their hostel details and current activity."
      />
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <Search size={17} className="absolute left-3 top-3.5 text-muted-foreground" />
            <input
              className="auth-input pl-10"
              aria-label="Search students"
              placeholder="Search name, ID, email or room"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            aria-label="Filter academic year"
            className="auth-input w-auto"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          >
            <option>All</option>
            {years.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
        <p className="text-xs text-muted-foreground">
          {filtered.length} of {demoStudents.length} students
        </p>
      </div>
      <div className="table-container overflow-x-auto rounded-lg border border-border bg-card">
        <table className="student-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Email</th>
              <th>Hostel & room</th>
              <th>Course</th>
              <th>Complaints</th>
              <th>Maintenance</th>
              <th>Active laundry</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.studentId}>
                <td data-label="Student" className="whitespace-nowrap">
                  <div>
                    <p className="font-medium">{s.name}</p>
                    <p className="text-xs text-muted-foreground">{s.studentId}</p>
                  </div>
                </td>
                <td data-label="Email" className="whitespace-nowrap text-xs">
                  {s.email}
                </td>
                <td data-label="Hostel & room" className="whitespace-nowrap text-xs">
                  {s.hostel} · {s.room}
                </td>
                <td data-label="Course" className="whitespace-nowrap text-xs">
                  <div>
                    <p>{s.course}</p>
                    <p className="text-muted-foreground">{s.year}</p>
                  </div>
                </td>
                <td data-label="Complaints">
                  {data.complaints.filter((c) => c.studentId === s.studentId).length}
                </td>
                <td data-label="Maintenance">
                  {data.maintenance.filter((m) => m.studentId === s.studentId).length}
                </td>
                <td data-label="Active laundry">
                  {data.laundry.filter((l) => l.studentId === s.studentId && !l.collected).length}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="empty-state border-0">
            <Users />
            No students match your search or selected academic year.
          </p>
        )}
      </div>
      <p className="mt-4 text-xs leading-6 text-muted-foreground">
        {demoStudents.length} demonstration students. These are sample profiles, not real accounts;
        only the preset Student demo account can log in.
      </p>
    </main>
  );
}

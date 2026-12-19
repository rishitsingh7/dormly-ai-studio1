import { usePrototypeData } from "@/components/dormly/prototype-store";
import { PageHeading } from "@/components/student/common";
import { demoStudents } from "@/lib/student-data";
export function AdminStudents() {
  const { data } = usePrototypeData();
  return (
    <main>
      <PageHeading
        eyebrow="DORMLY · ADMIN / WARDEN"
        title="Student management"
        description="Residents in this demonstration, with their hostel details and current activity."
      />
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
            {demoStudents.map((s) => (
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
      </div>
      <p className="mt-4 text-xs leading-6 text-muted-foreground">
        {demoStudents.length} demonstration students. These are sample profiles, not real accounts;
        only the preset Student demo account can log in.
      </p>
    </main>
  );
}

import SelectInput from "../components/forms/SelectInput.jsx";
import DataTable from "../components/tables/DataTable.jsx";
import { SEMESTERS } from "../constants/app.js";
import { matchesFilter, uniqueValues } from "../utils/collections.js";

export default function AttendancePage({ data, filters, setFilters }) {
  const rows = data.attendance.filter(
    (row) =>
      matchesFilter(row.courseCode, filters.courseCode) &&
      (!filters.date || row.date === filters.date) &&
      matchesFilter(row.department, filters.department) &&
      matchesFilter(row.session, filters.session) &&
      matchesFilter(row.semester, filters.semester) &&
      matchesFilter(row.level, filters.level),
  );

  function setFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  return (
    <section className="page active">
      <section className="panel">
        <h3>Attendance Records</h3>
        <div className="filters">
          <SelectInput first="All Courses" onChange={(value) => setFilter("courseCode", value)} options={uniqueValues(data.courses.map((course) => course.courseCode), data.attendance.map((record) => record.courseCode))} value={filters.courseCode} />
          <input onChange={(event) => setFilter("date", event.target.value)} type="date" value={filters.date} />
          <SelectInput first="All Departments" onChange={(value) => setFilter("department", value)} options={uniqueValues(data.students.map((student) => student.department), data.courses.map((course) => course.department), data.attendance.map((record) => record.department))} value={filters.department} />
          <SelectInput first="All Sessions" onChange={(value) => setFilter("session", value)} options={uniqueValues([data.settings.session], data.attendance.map((record) => record.session))} value={filters.session} />
          <SelectInput first="All Semesters" onChange={(value) => setFilter("semester", value)} options={SEMESTERS} value={filters.semester} />
          <SelectInput first="All Levels" onChange={(value) => setFilter("level", value)} options={uniqueValues(data.students.map((student) => student.level), data.courses.map((course) => course.level), data.attendance.map((record) => record.level))} value={filters.level} />
          <button
            className="ghost-button"
            onClick={() => setFilters({ courseCode: "", date: "", department: "", session: "", semester: "", level: "" })}
            type="button"
          >
            Clear
          </button>
        </div>
        <DataTable
          headers={["Date", "Time", "Course", "Lecturer", "Matric No", "Student", "Department", "Level", "Status"]}
          rows={rows.map((row) => [
            row.date,
            row.time,
            row.courseCode,
            row.lecturerName,
            row.matricNo,
            row.studentName,
            row.department,
            row.level,
            row.status,
          ])}
        />
      </section>
    </section>
  );
}

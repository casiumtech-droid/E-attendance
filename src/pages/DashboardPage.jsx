import StatCard from "../components/common/StatCard.jsx";

export default function DashboardPage({ data }) {
  const today = new Date().toISOString().slice(0, 10);

  return (
    <section className="page active">
      <div className="stats-grid">
        <StatCard label="Total Students" value={data.students.length} />
        <StatCard label="Total Lecturers" value={data.lecturers.length} />
        <StatCard label="Total Courses" value={data.courses.length} />
        <StatCard
          label="Attendance Today"
          value={data.attendance.filter((row) => row.date === today).length}
        />
      </div>

      <section className="panel">
        <h3>System Flow</h3>
        <div className="flow-grid">
          <span>Course card tapped</span>
          <span>Course opens</span>
          <span>Student taps card</span>
          <span>Attendance saved</span>
        </div>
      </section>
    </section>
  );
}

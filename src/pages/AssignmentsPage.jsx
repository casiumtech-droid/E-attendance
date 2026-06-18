import FormPage from "../components/pages/FormPage.jsx";
import SelectField from "../components/forms/SelectField.jsx";
import Actions from "../components/tables/Actions.jsx";
import TablePanel from "../components/tables/TablePanel.jsx";
import { SEMESTERS } from "../constants/app.js";

export default function AssignmentsPage({
  data,
  deleteRecord,
  form,
  kind,
  message,
  saveRecord,
  sessionOptions,
  title,
  updateForm,
}) {
  const isStudent = kind === "studentCourse";
  const leftField = isStudent ? "matricNo" : "lecturerId";
  const leftLabel = isStudent ? "Student" : "Lecturer";
  const rows = isStudent ? data.studentCourses : data.lecturerCourses;
  const leftOptions = isStudent
    ? data.students.map((student) => student.matricNo)
    : data.lecturers.map((lecturer) => lecturer.lecturerId);
  const action = isStudent ? "assignStudentCourse" : "assignLecturerCourse";
  const deleteAction = isStudent ? "deleteStudentCourse" : "deleteLecturerCourse";
  const tableTitle = isStudent ? "Student Course Assignments" : "Lecturer Course Assignments";
  const headers = isStudent
    ? ["Matric No", "Course Code", "Session", "Semester", "Action"]
    : ["Lecturer ID", "Course Code", "Session", "Semester", "Action"];

  function submit(event) {
    event.preventDefault();
    saveRecord(action, form, kind, kind);
  }

  return (
    <FormPage
      message={message}
      onSubmit={submit}
      table={
        <TablePanel
          headers={headers}
          rows={rows.map((row) => [
            row[leftField],
            row.courseCode,
            row.session,
            row.semester,
            <Actions onDelete={() => deleteRecord(deleteAction, row.rowNumber, kind)} />,
          ])}
          title={tableTitle}
        />
      }
      title={title}
    >
      <SelectField first={`Select ${leftLabel.toLowerCase()}`} label={leftLabel} onChange={(value) => updateForm(kind, leftField, value)} options={leftOptions} value={form[leftField]} />
      <SelectField first="Select course" label="Course" onChange={(value) => updateForm(kind, "courseCode", value)} options={data.courses.map((course) => course.courseCode)} value={form.courseCode} />
      <SelectField first="Select session" label="Session" onChange={(value) => updateForm(kind, "session", value)} options={sessionOptions} value={form.session} />
      <SelectField label="Semester" onChange={(value) => updateForm(kind, "semester", value)} options={SEMESTERS} value={form.semester} />
      <button className="primary-button" type="submit">Assign Course</button>
    </FormPage>
  );
}

import FormPage from "../components/pages/FormPage.jsx";
import TextField from "../components/forms/TextField.jsx";
import SelectField from "../components/forms/SelectField.jsx";
import Actions from "../components/tables/Actions.jsx";
import TablePanel from "../components/tables/TablePanel.jsx";
import { SEMESTERS } from "../constants/app.js";

export default function CourseCardsPage({
  data,
  deleteRecord,
  form,
  message,
  saveRecord,
  sessionOptions,
  showMessage,
  updateForm,
}) {
  function submit(event) {
    event.preventDefault();
    const course = data.courses.find((row) => row.courseCode === form.courseCode);
    const lecturer = data.lecturers.find((row) => row.lecturerId === form.lecturerId);

    if (!course || !lecturer) {
      showMessage(
        "courseCard",
        "Please register a course and lecturer before saving a course card.",
        "error",
      );
      return;
    }

    saveRecord(
      "registerCourseCard",
      {
        ...form,
        courseTitle: course.courseTitle,
        lecturerName: lecturer.lecturerName,
      },
      "courseCard",
      "courseCard",
    );
  }

  return (
    <FormPage
      message={message}
      onSubmit={submit}
      table={
        <TablePanel
          headers={["UID", "Course", "Title", "Lecturer", "Session", "Semester", "Action"]}
          rows={data.courseCards.map((card) => [
            card.courseUid,
            card.courseCode,
            card.courseTitle,
            card.lecturerName,
            card.session,
            card.semester,
            <Actions onDelete={() => deleteRecord("deleteCourseCard", card.rowNumber, "courseCard")} />,
          ])}
          title="Registered Course Cards"
        />
      }
      title="Course Card Registration"
    >
      <TextField label="Course UID" onChange={(value) => updateForm("courseCard", "courseUid", value)} placeholder="0477AA22BB" value={form.courseUid} />
      <SelectField first="Select course" label="Course Code" onChange={(value) => updateForm("courseCard", "courseCode", value)} options={data.courses.map((course) => course.courseCode)} value={form.courseCode} />
      <SelectField first="Select lecturer" label="Lecturer" onChange={(value) => updateForm("courseCard", "lecturerId", value)} options={data.lecturers.map((lecturer) => lecturer.lecturerId)} value={form.lecturerId} />
      <SelectField first="Select session" label="Session" onChange={(value) => updateForm("courseCard", "session", value)} options={sessionOptions} value={form.session} />
      <SelectField label="Semester" onChange={(value) => updateForm("courseCard", "semester", value)} options={SEMESTERS} value={form.semester} />
      <button className="primary-button" type="submit">Save Course Card</button>
    </FormPage>
  );
}

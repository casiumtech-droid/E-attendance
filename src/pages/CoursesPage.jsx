import FormPage from "../components/pages/FormPage.jsx";
import TextField from "../components/forms/TextField.jsx";
import SelectField from "../components/forms/SelectField.jsx";
import Actions from "../components/tables/Actions.jsx";
import TablePanel from "../components/tables/TablePanel.jsx";
import { SEMESTERS } from "../constants/app.js";
import { withoutEditIndex } from "../utils/records.js";

export default function CoursesPage({ data, deleteRecord, form, message, saveRecord, setForms, updateForm }) {
  function submit(event) {
    event.preventDefault();
    const currentRecord = form.editIndex === "" ? null : data.courses[form.editIndex];
    saveRecord(
      currentRecord ? "updateCourse" : "registerCourse",
      withoutEditIndex(form, currentRecord),
      "course",
      "course",
    );
  }

  return (
    <FormPage
      message={message}
      onSubmit={submit}
      table={
        <TablePanel
          headers={["Code", "Title", "Department", "Level", "Semester", "Session", "Action"]}
          rows={data.courses.map((course, index) => [
            course.courseCode,
            course.courseTitle,
            course.department,
            course.level,
            course.semester,
            course.session,
            <Actions
              onDelete={() => deleteRecord("deleteCourse", course.rowNumber, "course")}
              onEdit={() =>
                setForms((current) => ({ ...current, course: { ...course, editIndex: index } }))
              }
            />,
          ])}
          title="Courses List"
        />
      }
      title="Course Registration"
    >
      <TextField label="Course Code" onChange={(value) => updateForm("course", "courseCode", value)} placeholder="CSC101" value={form.courseCode} />
      <TextField label="Course Title" onChange={(value) => updateForm("course", "courseTitle", value)} placeholder="Introduction to Computing" value={form.courseTitle} />
      <TextField label="Department" onChange={(value) => updateForm("course", "department", value)} placeholder="Computer Science" value={form.department} />
      <TextField label="Level" onChange={(value) => updateForm("course", "level", value)} placeholder="100" value={form.level} />
      <SelectField label="Semester" onChange={(value) => updateForm("course", "semester", value)} options={SEMESTERS} value={form.semester} />
      <TextField label="Session" onChange={(value) => updateForm("course", "session", value)} placeholder="2025/2026" value={form.session} />
      <button className="primary-button" type="submit">Save Course</button>
    </FormPage>
  );
}

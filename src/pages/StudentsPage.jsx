import FormPage from "../components/pages/FormPage.jsx";
import TextField from "../components/forms/TextField.jsx";
import SelectField from "../components/forms/SelectField.jsx";
import Actions from "../components/tables/Actions.jsx";
import TablePanel from "../components/tables/TablePanel.jsx";
import { withoutEditIndex } from "../utils/records.js";

export default function StudentsPage({ data, deleteRecord, form, message, saveRecord, setForms, updateForm }) {
  function submit(event) {
    event.preventDefault();
    const currentRecord = form.editIndex === "" ? null : data.students[form.editIndex];
    saveRecord(
      currentRecord ? "updateStudent" : "registerStudent",
      withoutEditIndex(form, currentRecord),
      "student",
      "student",
    );
  }

  return (
    <FormPage
      message={message}
      onSubmit={submit}
      table={
        <TablePanel
          headers={["UID", "Matric No", "Name", "Department", "Level", "Session", "Status", "Action"]}
          rows={data.students.map((student, index) => [
            student.uid,
            student.matricNo,
            student.fullName,
            student.department,
            student.level,
            student.session,
            student.status,
            <Actions
              onDelete={() => deleteRecord("deleteStudent", student.rowNumber, "student")}
              onEdit={() =>
                setForms((current) => ({ ...current, student: { ...student, editIndex: index } }))
              }
            />,
          ])}
          title="Students List"
        />
      }
      title="Student Registration"
    >
      <TextField label="RFID UID" onChange={(value) => updateForm("student", "uid", value)} placeholder="04A1B2C3D4" value={form.uid} />
      <TextField label="Matric No" onChange={(value) => updateForm("student", "matricNo", value)} placeholder="CSC/2024/001" value={form.matricNo} />
      <TextField label="Full Name" onChange={(value) => updateForm("student", "fullName", value)} placeholder="Student full name" value={form.fullName} />
      <TextField label="Department" onChange={(value) => updateForm("student", "department", value)} placeholder="Computer Science" value={form.department} />
      <TextField label="Level" onChange={(value) => updateForm("student", "level", value)} placeholder="100" value={form.level} />
      <TextField label="Session" onChange={(value) => updateForm("student", "session", value)} placeholder="2025/2026" value={form.session} />
      <SelectField label="Status" onChange={(value) => updateForm("student", "status", value)} options={["Active", "Inactive"]} value={form.status} />
      <button className="primary-button" type="submit">Save Student</button>
    </FormPage>
  );
}

import FormPage from "../components/pages/FormPage.jsx";
import TextField from "../components/forms/TextField.jsx";
import SelectField from "../components/forms/SelectField.jsx";
import Actions from "../components/tables/Actions.jsx";
import TablePanel from "../components/tables/TablePanel.jsx";
import { withoutEditIndex } from "../utils/records.js";

export default function LecturersPage({ data, deleteRecord, form, message, saveRecord, setForms, updateForm }) {
  function submit(event) {
    event.preventDefault();
    const currentRecord = form.editIndex === "" ? null : data.lecturers[form.editIndex];
    saveRecord(
      currentRecord ? "updateLecturer" : "registerLecturer",
      withoutEditIndex(form, currentRecord),
      "lecturer",
      "lecturer",
    );
  }

  return (
    <FormPage
      message={message}
      onSubmit={submit}
      table={
        <TablePanel
          headers={["ID", "Name", "Department", "Session", "Status", "Action"]}
          rows={data.lecturers.map((lecturer, index) => [
            lecturer.lecturerId,
            lecturer.lecturerName,
            lecturer.department,
            lecturer.session,
            lecturer.status,
            <Actions
              onDelete={() => deleteRecord("deleteLecturer", lecturer.rowNumber, "lecturer")}
              onEdit={() =>
                setForms((current) => ({ ...current, lecturer: { ...lecturer, editIndex: index } }))
              }
            />,
          ])}
          title="Lecturers List"
        />
      }
      title="Lecturer Registration"
    >
      <TextField label="Lecturer ID" onChange={(value) => updateForm("lecturer", "lecturerId", value)} placeholder="LEC001" value={form.lecturerId} />
      <TextField label="Lecturer Name" onChange={(value) => updateForm("lecturer", "lecturerName", value)} placeholder="Lecturer full name" value={form.lecturerName} />
      <TextField label="Department" onChange={(value) => updateForm("lecturer", "department", value)} placeholder="Computer Science" value={form.department} />
      <TextField label="Session" onChange={(value) => updateForm("lecturer", "session", value)} placeholder="2025/2026" value={form.session} />
      <SelectField label="Status" onChange={(value) => updateForm("lecturer", "status", value)} options={["Active", "Inactive"]} value={form.status} />
      <button className="primary-button" type="submit">Save Lecturer</button>
    </FormPage>
  );
}

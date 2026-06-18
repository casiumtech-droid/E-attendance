import Message from "../components/common/Message.jsx";
import TextField from "../components/forms/TextField.jsx";
import SelectField from "../components/forms/SelectField.jsx";
import { SEMESTERS } from "../constants/app.js";

export default function SettingsPage({ form, message, saveRecord, updateForm }) {
  function submit(event) {
    event.preventDefault();
    saveRecord("saveSettings", form, "settings");
  }

  return (
    <section className="page active">
      <section className="panel">
        <h3>Session Management</h3>
        <form className="form-grid two-columns" onSubmit={submit}>
          <TextField label="Academic Session" onChange={(value) => updateForm("settings", "session", value)} placeholder="2025/2026" value={form.session} />
          <SelectField label="Current Semester" onChange={(value) => updateForm("settings", "semester", value)} options={SEMESTERS} value={form.semester} />
          <button className="primary-button" type="submit">Save Settings</button>
        </form>
        <Message value={message} />
      </section>
    </section>
  );
}

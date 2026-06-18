import { useEffect, useMemo, useState } from "react";
import AppLayout from "./components/layout/AppLayout.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import StudentsPage from "./pages/StudentsPage.jsx";
import LecturersPage from "./pages/LecturersPage.jsx";
import CoursesPage from "./pages/CoursesPage.jsx";
import CourseCardsPage from "./pages/CourseCardsPage.jsx";
import AssignmentsPage from "./pages/AssignmentsPage.jsx";
import AttendancePage from "./pages/AttendancePage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import { ADMIN_PASSWORD, ADMIN_USERNAME } from "./config/env.js";
import { blankData } from "./data/blankData.js";
import { blankForms } from "./data/blankForms.js";
import { getDashboardData, postAction } from "./services/backend.js";
import { getSessionOptions } from "./utils/options.js";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");
  const [data, setData] = useState(blankData);
  const [forms, setForms] = useState(blankForms);
  const [messages, setMessages] = useState({});
  const [status, setStatus] = useState("Ready");
  const [filters, setFilters] = useState({
    courseCode: "",
    date: "",
    department: "",
    session: "",
    semester: "",
    level: "",
  });

  const sessionOptions = useMemo(() => getSessionOptions(data), [data]);

  useEffect(() => {
    if (loggedIn) loadData();
  }, [loggedIn]);

  async function loadData() {
    setStatus("Loading...");

    try {
      const result = await getDashboardData();

      if (!result.success) {
        setStatus("Backend error");
        return;
      }

      const nextData = {
        students: result.students || [],
        lecturers: result.lecturers || [],
        courses: result.courses || [],
        courseCards: result.courseCards || [],
        studentCourses: result.studentCourses || [],
        lecturerCourses: result.lecturerCourses || [],
        attendance: result.attendance || [],
        settings: result.settings || blankData.settings,
      };

      setData(nextData);
      setForms((current) => ({ ...current, settings: nextData.settings }));
      setStatus("Connected");
    } catch (error) {
      console.error(error);
      setStatus("Connection failed");
    }
  }

  function showMessage(key, text, type = "success") {
    setMessages((current) => ({ ...current, [key]: { text, type } }));
  }

  function updateForm(formName, field, value) {
    setForms((current) => ({
      ...current,
      [formName]: { ...current[formName], [field]: value },
    }));
  }

  async function saveRecord(action, payload, messageKey, resetKey) {
    showMessage(messageKey, "Saving...");

    try {
      const result = await postAction(action, payload);

      if (!result.success) {
        showMessage(messageKey, result.message || "Something went wrong.", "error");
        return;
      }

      if (resetKey) {
        setForms((current) => ({ ...current, [resetKey]: blankForms()[resetKey] }));
      }

      showMessage(messageKey, result.message || "Saved successfully.");
      await loadData();
    } catch (error) {
      console.error(error);
      showMessage(messageKey, "Could not connect to Google Apps Script.", "error");
    }
  }

  async function deleteRecord(action, rowNumber, messageKey) {
    if (!window.confirm("Delete this record?")) return;

    try {
      const result = await postAction(action, { rowNumber });

      if (!result.success) {
        showMessage(messageKey, result.message || "Delete failed.", "error");
        return;
      }

      showMessage(messageKey, result.message || "Record deleted.");
      await loadData();
    } catch (error) {
      console.error(error);
      showMessage(messageKey, "Could not connect to Google Apps Script.", "error");
    }
  }

  function login(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    if (
      form.get("username")?.trim() !== ADMIN_USERNAME ||
      form.get("password")?.trim() !== ADMIN_PASSWORD
    ) {
      showMessage("login", "Invalid username or password.", "error");
      return;
    }

    setMessages({});
    setLoggedIn(true);
  }

  if (!loggedIn) {
    return <LoginPage message={messages.login} onLogin={login} />;
  }

  return (
    <AppLayout
      activePage={activePage}
      onLogout={() => setLoggedIn(false)}
      onPageChange={setActivePage}
      status={status}
    >
      {activePage === "dashboard" && <DashboardPage data={data} />}
      {activePage === "students" && (
        <StudentsPage
          data={data}
          deleteRecord={deleteRecord}
          form={forms.student}
          message={messages.student}
          saveRecord={saveRecord}
          setForms={setForms}
          updateForm={updateForm}
        />
      )}
      {activePage === "lecturers" && (
        <LecturersPage
          data={data}
          deleteRecord={deleteRecord}
          form={forms.lecturer}
          message={messages.lecturer}
          saveRecord={saveRecord}
          setForms={setForms}
          updateForm={updateForm}
        />
      )}
      {activePage === "courses" && (
        <CoursesPage
          data={data}
          deleteRecord={deleteRecord}
          form={forms.course}
          message={messages.course}
          saveRecord={saveRecord}
          setForms={setForms}
          updateForm={updateForm}
        />
      )}
      {activePage === "courseCards" && (
        <CourseCardsPage
          data={data}
          deleteRecord={deleteRecord}
          form={forms.courseCard}
          message={messages.courseCard}
          saveRecord={saveRecord}
          sessionOptions={sessionOptions}
          showMessage={showMessage}
          updateForm={updateForm}
        />
      )}
      {activePage === "studentCourses" && (
        <AssignmentsPage
          data={data}
          deleteRecord={deleteRecord}
          form={forms.studentCourse}
          kind="studentCourse"
          message={messages.studentCourse}
          saveRecord={saveRecord}
          sessionOptions={sessionOptions}
          title="Assign Courses to Student"
          updateForm={updateForm}
        />
      )}
      {activePage === "lecturerCourses" && (
        <AssignmentsPage
          data={data}
          deleteRecord={deleteRecord}
          form={forms.lecturerCourse}
          kind="lecturerCourse"
          message={messages.lecturerCourse}
          saveRecord={saveRecord}
          sessionOptions={sessionOptions}
          title="Assign Courses to Lecturer"
          updateForm={updateForm}
        />
      )}
      {activePage === "attendance" && (
        <AttendancePage data={data} filters={filters} setFilters={setFilters} />
      )}
      {activePage === "settings" && (
        <SettingsPage
          form={forms.settings}
          message={messages.settings}
          saveRecord={saveRecord}
          updateForm={updateForm}
        />
      )}
    </AppLayout>
  );
}

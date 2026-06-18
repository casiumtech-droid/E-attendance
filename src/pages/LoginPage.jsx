import Message from "../components/common/Message.jsx";

export default function LoginPage({ message, onLogin }) {
  return (
    <main className="login-page">
      <section className="login-panel">
        <div>
          <p className="eyebrow">Admin Portal</p>
          <h1>RFID Attendance</h1>
          <p className="muted">
            Manage students, lecturers, courses, RFID cards, assignments, and attendance records.
          </p>
        </div>

        <form className="form-grid" onSubmit={onLogin}>
          <label>
            Username
            <input autoComplete="username" name="username" placeholder="admin" required />
          </label>
          <label>
            Password
            <input
              autoComplete="current-password"
              name="password"
              placeholder="Password"
              required
              type="password"
            />
          </label>
          <button className="primary-button" type="submit">
            Login
          </button>
          <Message value={message} />
        </form>
      </section>
    </main>
  );
}

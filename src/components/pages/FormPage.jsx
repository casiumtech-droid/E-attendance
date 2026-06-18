import Message from "../common/Message.jsx";

export default function FormPage({ children, message, onSubmit, table, title }) {
  return (
    <section className="page active">
      <section className="panel">
        <h3>{title}</h3>
        <form className="form-grid two-columns" onSubmit={onSubmit}>
          {children}
        </form>
        <Message value={message} />
      </section>
      {table}
    </section>
  );
}

import DataTable from "./DataTable.jsx";

export default function TablePanel({ headers, rows, title }) {
  return (
    <section className="panel">
      <h3>{title}</h3>
      <DataTable headers={headers} rows={rows} />
    </section>
  );
}

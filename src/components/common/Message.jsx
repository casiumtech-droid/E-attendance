export default function Message({ value }) {
  return <p className={`message ${value?.type || ""}`}>{value?.text || ""}</p>;
}

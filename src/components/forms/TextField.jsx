export default function TextField({ label, onChange, placeholder, value }) {
  return (
    <label>
      {label}
      <input
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required
        value={value || ""}
      />
    </label>
  );
}

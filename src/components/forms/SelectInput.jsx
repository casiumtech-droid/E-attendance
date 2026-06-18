export default function SelectInput({ first, onChange, options, required = false, value }) {
  return (
    <select onChange={(event) => onChange(event.target.value)} required={required} value={value || ""}>
      {first && <option value="">{first}</option>}
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

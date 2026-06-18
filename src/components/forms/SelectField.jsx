import SelectInput from "./SelectInput.jsx";

export default function SelectField({ first, label, onChange, options, value }) {
  return (
    <label>
      {label}
      <SelectInput first={first} onChange={onChange} options={options} required value={value} />
    </label>
  );
}

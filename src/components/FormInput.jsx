export default function FormInput({ label, name, type, value, onChange }) {
    return <label htmlFor={name}>
        {label}:{" "}
        <input 
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange} />
    </label>
}

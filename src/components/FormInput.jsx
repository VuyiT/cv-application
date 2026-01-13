import "../styles/FormInput.css"

export default function FormInput({ label, name, type, value, onChange }) {
    return <label htmlFor={name} className="formInputLabel">
        {label}:{" "}
        <input 
        className="formInputField"
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange} />
    </label>
}

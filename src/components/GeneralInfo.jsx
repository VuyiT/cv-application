import { useState } from "react";

function FormInput({ label, name, type, value, onChange }) {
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

export default function GeneralInfo() {
    const [firstName, setFirstName] = useState("");

    const handleFirstNameChange = e => setFirstName(e.target.value);

    return (
        <section>
            <h1>General Information</h1>
            <form action="">
                <FormInput 
                  label="First Name"
                  name="fName"
                  type="text"
                  value={firstName}
                  onChange={handleFirstNameChange}
                />
                <button type="submit">Submit</button>
            </form>
        </section>
    );
}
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
    const [status, setStatus] = useState("editing");

    const submitting = status === "submitting";
    const submitted = status === "submitted";

    const handleInputEditing= () => {
        setStatus("editing");
    };

    if (submitted) {
        return (
            <div>
                <h1>General Information</h1>
                <p><b>Name: </b>{firstName}</p>
                <button onClick={handleInputEditing}>Edit</button>
            </div>
        );
    }

    const handleFirstNameChange = e => setFirstName(e.target.value);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("submitting");
        await(submitForm());
        setStatus("submitted");
    };

    return (
        <section>
            <h1>General Information</h1>
            <form onSubmit={handleSubmit}>
                <FormInput 
                  label="First Name"
                  name="fName"
                  type="text"
                  value={firstName}
                  onChange={handleFirstNameChange}
                />
                <button type="submit">Submit</button>
                {submitting && <p>saving...</p>}
            </form>
        </section>
    );
}

function submitForm() {
    return new Promise(resolve => {
        setTimeout(resolve, 2000);
    })
}
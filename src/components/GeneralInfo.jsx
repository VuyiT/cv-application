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
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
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
                <p><b>Name: </b>{fullName}</p>
                <p><b>Email: </b>{email}</p>
                <p><b>Phone Number: </b>{phoneNumber}</p>
                <button onClick={handleInputEditing}>Edit</button>
            </div>
        );
    }

    const handleFullNameChange = e => setFullName(e.target.value);
    const handleEmailChange = e => setEmail(e.target.value);
    const handlePhoneNumberChange = e => setPhoneNumber(e.target.value);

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
                  label="Full Name"
                  name="fName"
                  type="text"
                  value={fullName}
                  onChange={handleFullNameChange}
                />
                <FormInput 
                  label="Email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                />
                <FormInput 
                  label="Phone Number"
                  name="tel"
                  type="tel"
                  value={phoneNumber}
                  onChange={handlePhoneNumberChange}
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
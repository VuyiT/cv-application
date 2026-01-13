import { useState } from "react";
import FormInput from "./FormInput";

export default function WorkExp() {
    const [compName, setCompName] = useState("");
    const [posTitle, setPosTitle] = useState("");
    const [mainResp, setMainResp] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [status, setStatus] = useState("editing");

    const handleCompNameChange = e => setCompName(e.target.value);
    const handlePosTitleChange = e => setPosTitle(e.target.value);
    const handleMainRepChange = e => setMainResp(e.target.value);
    const handleStartDateChange = e => setStartDate(e.target.value);
    const handleEndDateChange = e => setEndDate(e.target.value);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("submitting");
        await(submitForm());
        setStatus("submitted");
    };
    const handleInputEditing = () => setStatus("editing");
    
    const submitting = status === "submitting";
    const submitted = status === "submitted";

    if (submitted) {
        return (
            <section>
                <h1>Work Experience</h1>
                <p><b>Company Name: </b>{compName}</p>
                <p><b>Position Title: </b>{posTitle}</p>
                <p><b>Main Responsibilities: </b>{mainResp}</p>
                <p><b>Start Date: </b>{startDate}</p>
                <p><b>End Date: </b>{endDate}</p>
                <button onClick={handleInputEditing}>Edit</button>
            </section>
        );
    }

    return (
        <section>
            <h3>Work Experience</h3>
            <form onSubmit={handleSubmit}>
                <FormInput
                  label="Company Name"
                  name="cName"
                  type="text"
                  value={compName}
                  onChange={handleCompNameChange}
                />
                <FormInput
                  label="Position Title"
                  name="pTitle"
                  type="text"
                  value={posTitle}
                  onChange={handlePosTitleChange}
                />
                <label htmlFor="mainResp">Main Responsibilities:{" "} 
                    <textarea 
                      name="mainResp"
                      id="mainResp"
                      value={mainResp}
                      onChange={handleMainRepChange}
                    />
                </label>
                <FormInput
                  label="Start Date"
                  name="sDate"
                  type="date"
                  value={startDate}
                  onChange={handleStartDateChange}
                />
                <FormInput
                  label="End Date"
                  name="eDate"
                  type="date"
                  value={endDate}
                  onChange={handleEndDateChange}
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
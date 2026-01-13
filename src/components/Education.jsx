import { useState } from "react";
import FormInput from "./FormInput";

export default function EducationalInfo() {
    const [schoolName, setSchoolName] = useState("");
    const [studyTitle, setStudyTitle] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [status, setStatus] = useState("editing");

    const handleSchoolNameChange = e => setSchoolName(e.target.value);
    const handleStudyTitleChange = e => setStudyTitle(e.target.value);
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
                <h1>Educational Experience</h1>
                <p><b>Name of School: </b>{schoolName}</p>
                <p><b>Title of Study: </b>{studyTitle}</p>
                <p><b>Start Date: </b>{startDate}</p>
                <p><b>End Date: </b>{endDate}</p>
                <button onClick={handleInputEditing}>Edit</button>
            </section>
        );
    }

    return (
        <section>
            <h1>Educational Information</h1>
            <form onSubmit={handleSubmit}>
                <FormInput
                  label="Name of School"
                  name="sName"
                  type="text"
                  value={schoolName}
                  onChange={handleSchoolNameChange}
                />
                <FormInput
                  label="Title of Study"
                  name="sTitle"
                  type="text"
                  value={studyTitle}
                  onChange={handleStudyTitleChange}
                />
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
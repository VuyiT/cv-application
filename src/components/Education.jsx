import { useState } from "react";
import FormInput from "./FormInput";

export default function EducationalInfo() {
    const [schoolName, setSchoolName] = useState("");
    const [studyTitle, setStudyTitle] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const handleSchoolNameChange = e => setSchoolName(e.target.value);
    const handleStudyTitleChange = e => setStudyTitle(e.target.value);
    const handleStartDateChange = e => setStartDate(e.target.value);
    const handleEndDateChange = e => setEndDate(e.target.value);

    return (
        <section>
            <h1>Educational Information</h1>
            <form>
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
            </form>
        </section>
    );
}
import { useState } from "react";

export default function GeneralInfo() {
    const [name, setName] = useState("");

    return (
        <section>
            <h1>General Information</h1>
            <form action="">
                <label htmlFor="name">
                    Name: {" "}
                    <input
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      id="name" />
                </label>
                
                <button type="submit">Submit</button>
            </form>
        </section>
    );
}
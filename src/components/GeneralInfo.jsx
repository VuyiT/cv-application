export default function GeneralInfo() {
    return (
        <section>
            <h1>General Information</h1>
            <form action="">
                <label htmlFor="name">
                    Name: {" "}
                    <input
                      type="text"
                      name="name"
                      id="name" />
                </label>
                <button type="submit">Submit</button>
            </form>
        </section>
    );
}
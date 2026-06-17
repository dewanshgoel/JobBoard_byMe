import { useState } from "react";
function ApplicationForm() {
const [name, setName] = useState("");
const [email, setEmail] = useState("");
function handleSubmit(event) {

    event.preventDefault();

    console.log(name);
    console.log(email);

    alert("Application Submitted");

}
  return (
    <div className="form-container">

      <h2>Apply For Job</h2>

      <form onSubmit={handleSubmit}>

        <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(event) =>
                setName(event.target.value)
            }
        />

        <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) =>
                setEmail(event.target.value)
            }
        />

        <button type="submit">
          Submit Application
        </button>

      </form>
    </div>
  );
}

export default ApplicationForm;
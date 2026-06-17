import { useEffect, useState } from "react";
import JobList from "../components/JobList";

function Jobs() {

  const [searchTerm, setSearchTerm] = useState("");

  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/jobs")
      .then((response) => response.json())
      .then((data) => setJobs(data))
  }, []);

  return (
    <div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search jobs..."
          value={searchTerm}
          onChange={(event) =>
            setSearchTerm(event.target.value)
          }
        />
      </div>

      <JobList
        jobs={jobs.filter((job) =>
          job.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
        )}
      />

    </div>
  );
}

export default Jobs;
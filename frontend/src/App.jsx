import { useEffect, useState } from "react";
import {
  Briefcase,
  MapPin,
  Building2,
  Pencil,
  Trash2,
  Search,
} from "lucide-react";

import "./App.css";
function App() {
  const [jobs, setJobs] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [company, setCompany] = useState("");
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = () => {
    fetch("http://localhost:8080/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data));
  };

  const addJob = async () => {
  const newJob = {
    company,
    title,
    location,
  };

  if (editingId) {
    await fetch(`http://localhost:8080/jobs/${editingId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newJob),
    });

    setEditingId(null);
  } else {
    await fetch("http://localhost:8080/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newJob),
    });
  }

  fetchJobs();

  setCompany("");
  setTitle("");
  setLocation("");
};

  const deleteJob = async (id) => {
    await fetch(`http://localhost:8080/jobs/${id}`, {
      method: "DELETE",
    });

    fetchJobs();
  };

  const editJob = (job) => {
    setCompany(job.company);
    setTitle(job.title);
    setLocation(job.location);

    setEditingId(job.id);
  };

  return (
    <>
      <nav className="navbar">
        <h2>JobBoard</h2>

        <div className="nav-links">
          <span>Dashboard</span>
          <span>Jobs</span>
          <span>Profile</span>
        </div>
      </nav>

    <div className="app">
      <h1 className="title">JobBoard Dashboard</h1>

      <div className="stats-container">

        <div className="stat-card">
          <h2>{jobs.length}</h2>
          <p>Total Jobs</p>
        </div>

        <div className="stat-card">
          <h2>
            {
              jobs.filter(job =>
                job.location.toLowerCase().includes("remote")
              ).length
            }
          </h2>
          <p>Remote Jobs</p>
        </div>

        <div className="stat-card">
          <h2>
            {
              jobs.filter(job =>
                job.title.toLowerCase().includes("developer")
              ).length
            }
          </h2>
          <p>Developers</p>
        </div>

      </div>

      <div className="search-box">
        <Search size={18} />

        <input
          type="text"
          placeholder="Search jobs..."
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

        <div className="form">

          <input
            type="text"
            placeholder="Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <input
            type="text"
            placeholder="Job Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <button onClick={addJob}>
            {editingId ? "Update Job" : "Add Job"}
          </button>

        </div>
      </div>

        
      <div className="jobs-container">
        {jobs
          .filter((job) =>
            job.company.toLowerCase().includes(search.toLowerCase()) ||
            job.title.toLowerCase().includes(search.toLowerCase()) ||
            job.location.toLowerCase().includes(search.toLowerCase())
          )
          .map((job, index) => (
          <div className="job-card" key={index}>

            <div className="company-row">
              <Building2 size={22} />
              <h2>{job.company}</h2>
            </div>

            <div className="title-row">
              <Briefcase size={18} />
              <h3>{job.title}</h3>
            </div>

            <div className="location-row">
              <MapPin size={18} />
              <p>{job.location}</p>
            </div>

            <div className="button-group">

              <button onClick={() => editJob(job)}>
                <Pencil size={16} />
                Edit
              </button>

              <button onClick={() => deleteJob(job.id)}>
                <Trash2 size={16} />
                Delete
              </button>

            </div>

          </div>
            ))}
      </div>
    </>
  );
}
export default App;
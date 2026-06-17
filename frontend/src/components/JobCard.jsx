function JobCard({ title, company, location }) {
  return (
    <div className="job-card">
      <h2>{title}</h2>

      <p>Company: {company}</p>

      <p>Location: {location}</p>

      <button>Apply Now</button>
    </div>
  );
}

export default JobCard;
import JobCard from "./JobCard";

function JobList({ jobs }) {

  if (jobs.length === 0) {
    return (
      <h2 className="no-jobs">
        No jobs found
      </h2>
    );
  }

  return (
    <div className="job-list">
      {jobs.map((job, index) => (
        <JobCard
          key={index}
          title={job.title}
          company={job.company}
          location={job.location}
        />
      ))}
    </div>
  );
}

export default JobList;
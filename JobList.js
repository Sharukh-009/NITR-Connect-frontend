import React, { useEffect, useState } from "react";
import axios from "axios";

const JobList = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/jobs").then((res) => setJobs(res.data));
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Available Job Roles</h2>
      {jobs.map((job, index) => (
        <div key={index} style={{ border: "1px solid #ccc", margin: "1rem", padding: "1rem" }}>
          <h3>{job.title}</h3>
          <p><strong>Company:</strong> {job.company}</p>
          <p>{job.description}</p>
          <p><strong>Posted By:</strong> {job.postedBy}</p>
        </div>
      ))}
    </div>
  );
};

export default JobList;

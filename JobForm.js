import React, { useState } from "react";
import axios from "axios";

const JobForm = () => {
  const [job, setJob] = useState({ title: "", company: "", description: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const decoded = JSON.parse(atob(token.split(".")[1])); // Decode JWT payload
    try {
      await axios.post("http://localhost:5000/api/jobs", {
        ...job,
        postedBy: decoded.email,
      });
      alert("Job Posted!");
      setJob({ title: "", company: "", description: "" }); // reset form
    } catch (err) {
      alert("Failed to post job");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "2rem" }}>
      <h2>Post a Job</h2>
      <input
        placeholder="Title"
        value={job.title}
        onChange={(e) => setJob({ ...job, title: e.target.value })}
      />
      <input
        placeholder="Company"
        value={job.company}
        onChange={(e) => setJob({ ...job, company: e.target.value })}
      />
      <textarea
        placeholder="Description"
        value={job.description}
        onChange={(e) => setJob({ ...job, description: e.target.value })}
      />
      <button type="submit">Post</button>
    </form>
  );
};

export default JobForm;

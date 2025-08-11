import React, { useState } from "react";
import axios from "axios";

const IdeaForm = () => {
  const [idea, setIdea] = useState({ title: "", description: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const decoded = JSON.parse(atob(token.split(".")[1]));
    await axios.post("http://localhost:5000/api/ideas", { ...idea, author: decoded.email });
    alert("Idea Posted!");
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "2rem" }}>
      <h2>Share Your Idea</h2>
      <input placeholder="Title" onChange={(e) => setIdea({ ...idea, title: e.target.value })} />
      <textarea placeholder="Description" onChange={(e) => setIdea({ ...idea, description: e.target.value })} />
      <button type="submit">Post</button>
    </form>
  );
};

export default IdeaForm;

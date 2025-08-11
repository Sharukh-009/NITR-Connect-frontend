import React, { useEffect, useState } from "react";
import axios from "axios";

const IdeaList = () => {
  const [ideas, setIdeas] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/ideas").then((res) => setIdeas(res.data));
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Available Ideas</h2>
      {ideas.map((idea, index) => (
        <div key={index} style={{ border: "1px solid #ccc", margin: "1rem", padding: "1rem" }}>
          <h3>{idea.title}</h3>
          <p>{idea.description}</p>
          <p><strong>Author:</strong> {idea.author}</p>
        </div>
      ))}
    </div>
  );
};

export default IdeaList;

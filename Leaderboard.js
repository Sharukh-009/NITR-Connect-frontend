import React, { useEffect, useState } from "react";
import axios from "axios";

const Leaderboard = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/users/leaderboard")
      .then((res) => setUsers(res.data));
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Leaderboard</h2>
      <ul>
        {users.map((u, i) => (
          <li key={i}>
            {u.email} - Jobs: {u.jobPosts}, Ideas: {u.ideaPosts}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Leaderboard;

import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./Login";
import JobForm from "./JobForm";
import IdeaForm from "./IdeaForm";
import Leaderboard from "./Leaderboard";
import JobList from "./JobList";
import IdeaList from "./IdeaList";
import './App.css';




const App = () => {
  const [token, setToken] = useState(localStorage.getItem("token"));

  if (!token) return <Login setToken={setToken} />;

  return (
    <Router>
      <nav style={{ display: "flex", gap: "1rem", padding: "1rem", background: "#eee" }}>
  <Link className="navop" to="/">Post Job</Link>
  <Link className="navop" to="/jobs">View Jobs</Link>
  <Link className="navop" to="/ideas">Post Idea</Link>
  <Link className="navop" to="/ideas/view">View Ideas</Link>
  <Link className="navop" to="/leaderboard">Leaderboard</Link>
  <button onClick={() => { localStorage.removeItem("token"); setToken(null); }}>Logout</button>
</nav>

      <Routes>
        <Route path="/" element={<JobForm />} />
        <Route path="/ideas" element={<IdeaForm />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/jobs" element={<JobList />} />
        <Route path="/ideas/view" element={<IdeaList />} />

      </Routes>
    </Router>
  );
};

export default App;

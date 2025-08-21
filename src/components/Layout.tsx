import type { ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loadData, saveData } from "../utils/storage";
import "../index.css";

export default function Layout({ children }: { children: ReactNode }) {
  const user = loadData("currentUser");
  const navigate = useNavigate();

  const handleLogout = () => {
    saveData("currentUser", null);
    navigate("/login");
  };

  return (
    <>
      <header>
        {/* ✅ Make Skill Passport clickable */}
        <h1>
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>
            🚀 Skill Passport
          </Link>
        </h1>

        <nav>
          <Link to="/leaderboard">Leaderboard</Link>
          <Link to="/internships">Internships</Link>
          <Link to="/roadmaps">Roadmaps</Link>
          <Link to="/postings">Jobs</Link>
          {user?.role === "student" && <Link to="/student">Dashboard</Link>}
          {user?.role === "recruiter" && (
            <Link to="/recruiter">Recruiter Panel</Link>
          )}
          {user?.role === "student" && (
  <>
    <Link to="/applications">My Applications</Link> {/* ✅ NEW */}
  </>
)}

          {user ? (
            <button onClick={handleLogout}>Logout</button>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/">Register</Link>
            </>
          )}
        </nav>
      </header>

      <div className="container">{children}</div>

      <footer>© 2025 Skill Passport — Showcasing Tech Talent</footer>
    </>
  );
}

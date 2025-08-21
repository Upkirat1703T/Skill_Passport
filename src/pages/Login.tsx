import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadData, saveData } from "../utils/storage";
import Layout from "../components/Layout";
import { fetchGitHubProfile } from "../utils/github";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    const users = loadData("users") || [];
    const user = users.find(
      (u: any) => u.email === email && u.password === password
    );

    if (!user) {
      alert("❌ Invalid credentials. Please try again.");
      return;
    }

    // ✅ Auto-sync GitHub if student has username bound
    if (user.role === "student" && user.githubUsername) {
      try {
        const { rawScore, professionalScore, techStack, frameworks } =
          await fetchGitHubProfile(user.githubUsername);

        // update in storage
        user.rawScore = rawScore;
        user.professionalScore = professionalScore;
        user.techStack = techStack;
        user.frameworks = frameworks;

        const updatedUsers = users.map((u: any) =>
          u.email === user.email ? user : u
        );
        saveData("users", updatedUsers);
      } catch (e) {
        console.error("⚠️ GitHub auto-sync failed:", e);
      }
    }

    // Save current session
    saveData("currentUser", user);

    // Navigate to correct dashboard
    if (user.role === "student") navigate("/student");
    else if (user.role === "recruiter") navigate("/recruiter");
  };

  return (
    <Layout>
      <div className="card" style={{ maxWidth: "400px", margin: "0 auto" }}>
        <h2>🔑 Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin} style={{ width: "100%" }}>
          Login
        </button>

        <p style={{ fontSize: "14px", marginTop: "10px" }}>
          Don’t have an account? <a href="/register">Register here</a>
        </p>
      </div>
    </Layout>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveData, loadData } from "../utils/storage";
import Layout from "../components/Layout";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const navigate = useNavigate();

  const handleRegister = () => {
    const users = loadData("users") || [];
    if (users.some((u: any) => u.email === email)) {
      return alert("User already exists!");
    }
    users.push({
      name,
      email,
      password,
      role,
      score: 0,
      githubUsername: "",
      techStack: [],
    });
    saveData("users", users);
    navigate("/login");
  };

  return (
    <Layout>
      <div className="card">
        <h2>Register</h2>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="recruiter">Recruiter</option>
        </select>
        <button onClick={handleRegister}>Register</button>
      </div>
    </Layout>
  );
}

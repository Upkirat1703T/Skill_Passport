import { useState } from "react";
import Layout from "../components/Layout";
import { loadData } from "../utils/storage";

export default function RecruiterDashboard() {
  const users = loadData("users") || [];
  const students = users.filter((u: any) => u.role === "student");

  const [langFilter, setLangFilter] = useState("");
  const [fwFilter, setFwFilter] = useState("");

  const filtered = students
    .filter((s: any) =>
      (langFilter === "" || s.techStack?.includes(langFilter)) &&
      (fwFilter === "" || s.frameworks?.includes(fwFilter))
    )
    .sort((a:any, b:any) => b.professionalScore - a.professionalScore);

  return (
    <Layout>
      <div className="card">
        <h2>Recruiter Dashboard</h2>
        <p>Filter candidates by technologies and frameworks:</p>
        <input
          placeholder="Language filter (e.g. Python)"
          value={langFilter}
          onChange={(e) => setLangFilter(e.target.value)}
        />
        <input
          placeholder="Framework filter (e.g. React)"
          value={fwFilter}
          onChange={(e) => setFwFilter(e.target.value)}
        />
      </div>

      {filtered.length > 0 ? (
        filtered.map((s: any, i: number) => (
          <div key={s.email} className="card">
            <h3>#{i + 1} {s.name} ({s.githubUsername || "N/A"})</h3>
            <p><strong>Raw Score:</strong> {s.rawScore}</p>
            <p><strong>Professional Score:</strong> {s.professionalScore}/10</p>
            <p><strong>Languages:</strong> {s.techStack?.join(", ") || "N/A"}</p>
            <p><strong>Frameworks:</strong> {s.frameworks?.join(", ") || "N/A"}</p>
          </div>
        ))
      ) : (
        <div className="card"><p>No students match the filters.</p></div>
      )}
    </Layout>
  );
}

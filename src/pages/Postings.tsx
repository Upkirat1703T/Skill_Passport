import { useState } from "react";
import Layout from "../components/Layout";
import { loadData, saveData } from "../utils/storage";

export default function Postings() {
  const user = loadData("currentUser");
  const postings = loadData("postings") || [];
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [req, setReq] = useState("");
  const [career, setCareer] = useState("Full Stack Developer");
  const [type, setType] = useState("Internship"); // NEW

  const careerRoles = [
    "Full Stack Developer",
    "Data Scientist",
    "Cybersecurity Specialist",
    "Cloud Engineer",
    "Mobile App Developer",
    "DevOps Engineer",
    "AI / ML Engineer",
    "Game Developer",
    "Blockchain Developer",
    "UI/UX Designer",
  ];

  const handlePost = () => {
    if (!title || !desc) return alert("Fill all fields!");
    const newPost = {
      id: Date.now(),
      title,
      description: desc,
      requirements: req,
      careerRole: career,
      type,
      postedBy: user.email,
      applicants: [],
    };
    const updated = [...postings, newPost];
    saveData("postings", updated);
    setTitle(""); setDesc(""); setReq("");
    alert(`✅ ${type} posted under ${career}`);
  };

  const handleApply = (postId: number) => {
    const updated = postings.map((p: any) => {
      if (p.id === postId) {
        const applicant = {
          name: user.name,
          email: user.email,
          githubUsername: user.githubUsername,
          professionalScore: user.professionalScore,
          techStack: user.techStack,
          frameworks: user.frameworks,
          status: "Applied",
        };
        if (!p.applicants.some((a: any) => a.email === applicant.email)) {
          p.applicants.push(applicant);
        }
      }
      return p;
    });
    saveData("postings", updated);
    alert("📩 Applied successfully!");
  };

  const updateStatus = (postId: number, email: string, status: string) => {
    const updated = postings.map((p: any) => {
      if (p.id === postId) {
        p.applicants = p.applicants.map((a: any) =>
          a.email === email ? { ...a, status } : a
        );
      }
      return p;
    });
    saveData("postings", updated);
    window.location.reload();
  };

  return (
    <Layout>
      <h2>💼 Jobs & Internships</h2>

      {user?.role === "recruiter" && (
        <div className="card" style={{ marginBottom: "20px" }}>
          <h3>Post a New Opportunity</h3>
          <input
            placeholder="Job/Internship Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            style={{ width: "100%", marginBottom: "10px" }}
          />
          <input
            placeholder="Requirements (comma separated)"
            value={req}
            onChange={(e) => setReq(e.target.value)}
          />
          <select value={career} onChange={(e) => setCareer(e.target.value)}>
            {careerRoles.map((role, i) => (
              <option key={i} value={role}>{role}</option>
            ))}
          </select>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            style={{ marginLeft: "10px" }}
          >
            <option value="Internship">Internship</option>
            <option value="Job">Job</option>
          </select>
          <button onClick={handlePost}>Post</button>
        </div>
      )}

      {postings.map((p: any) => (
        <div key={p.id} className="card">
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <p><strong>Requirements:</strong> {p.requirements}</p>
          <p><strong>Career Role:</strong> {p.careerRole}</p>
          <p><strong>Type:</strong> {p.type}</p>
          <p><strong>Posted by:</strong> {p.postedBy}</p>

          {user?.role === "student" && (
            <button onClick={() => handleApply(p.id)}>Apply</button>
          )}

          {user?.role === "recruiter" && user.email === p.postedBy && (
            <div style={{ marginTop: "10px" }}>
              <h4>Applicants:</h4>
              {p.applicants.length === 0 && <p>No applicants yet.</p>}
              {p.applicants.map((a: any) => (
                <div key={a.email} style={{ marginBottom: "10px" }}>
                  <strong>{a.name}</strong> ({a.email}) <br />
                  GitHub: {a.githubUsername || "N/A"} <br />
                  Score: {a.professionalScore}/10 <br />
                  Skills: {a.techStack?.join(", ") || "N/A"} <br />
                  Status: {a.status} <br />
                  <select
                    value={a.status}
                    onChange={(e) => updateStatus(p.id, a.email, e.target.value)}
                  >
                    <option value="Applied">Applied</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Hired">Hired</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </Layout>
  );
}

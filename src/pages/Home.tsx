import { useState } from "react";
import Layout from "../components/Layout";
import { Link, useNavigate } from "react-router-dom";
import "../index.css";

export default function Home() {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const roadmaps = [
    { title: "Full Stack Developer", short: "Frontend + Backend...", details: ["HTML", "React", "Node.js"] },
    { title: "Data Scientist", short: "Data & AI", details: ["Python", "ML", "TensorFlow"] },
    { title: "Cybersecurity Specialist", short: "Protect systems", details: ["Linux", "Ethical Hacking"] },
    { title: "Cloud Engineer", short: "Design scalable infra", details: ["AWS", "Kubernetes"] },
    // ... (Add others as you did earlier)
  ];

  const toggleOpen = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <Layout>
      <div className="hero">
        <h1>🚀 Skill Passport</h1>
        <p>Showcase GitHub skills, explore careers, and get recruiter opportunities.</p>
        <div className="hero-buttons">
          <Link className="btn-primary" to="/register">Get Started</Link>
          <Link className="btn-secondary" to="/login">Login</Link>
        </div>
      </div>

      <div className="roadmap-section">
        <h2>📘 Career Roadmaps</h2>
        <div className="roadmap-grid">
          {roadmaps.map((r, i) => (
            <div
              key={i}
              className={`roadmap-card ${openIndex === i ? "open" : ""}`}
              onClick={() => toggleOpen(i)}
            >
              <h3>{r.title}</h3>
              <p>{r.short}</p>
              {openIndex === i && (
                <ul>
                  {r.details.map((step, j) => <li key={j}>✅ {step}</li>)}
                </ul>
              )}
              <button
                className="btn-primary"
                onClick={() => navigate(`/postings?career=${encodeURIComponent(r.title)}`)}
              >
                View {r.title} Jobs
              </button>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

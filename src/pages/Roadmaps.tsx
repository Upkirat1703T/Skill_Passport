import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import "../index.css";

export default function Home() {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Roadmap Data
  const roadmaps = [
    {
      title: "🌐 Full Stack Developer",
      short: "Frontend + Backend + Databases → Build complete applications",
      details: [
        "Learn HTML, CSS, JavaScript fundamentals",
        "Master a frontend framework (React, Angular, Vue)",
        "Backend with Node.js/Express or Django/Flask",
        "Databases (MongoDB, MySQL, PostgreSQL)",
        "Deployment with Docker & CI/CD",
      ],
      trending: true,
    },
    {
      title: "📊 Data Scientist",
      short: "Work with data → ML, AI and advanced analytics",
      details: [
        "Learn Python, Statistics, Probability",
        "Data Libraries: Pandas, NumPy, Matplotlib",
        "Machine Learning with Scikit-learn",
        "Deep Learning with TensorFlow/PyTorch",
        "Deploy ML Models with MLOps",
      ],
      trending: true,
    },
    {
      title: "🔒 Cybersecurity Specialist",
      short: "Protect systems & networks",
      details: [
        "Networking & Linux fundamentals",
        "Ethical Hacking tools (Nmap, Burp Suite)",
        "Web Security (OWASP Top 10)",
        "Penetration Testing & Red/Blue Teams",
        "Cloud & App Security",
      ],
    },
    {
      title: "☁️ Cloud Engineer",
      short: "Design & manage scalable cloud infrastructures",
      details: [
        "AWS / Azure / GCP fundamentals",
        "Containers: Docker & Kubernetes",
        "Infrastructure as Code (Terraform, Ansible)",
        "Automation with CI/CD",
        "Monitoring & Scaling",
      ],
      trending: true,
    },
    {
      title: "📱 Mobile App Developer",
      short: "Build native/cross-platform apps for Android & iOS",
      details: [
        "Learn Android (Kotlin/Java) or Swift (iOS)",
        "Cross-platform frameworks: Flutter/React Native",
        "Mobile UI/UX Design",
        "APIs, Push Notifications, Firebase",
        "Publish apps to Stores",
      ],
    },
  ];

  const toggleOpen = (index: number) =>
    setOpenIndex(openIndex === index ? null : index);

  return (
    <Layout>
      {/* Hero Section */}
      <div className="hero">
        <h1>🚀 Skill Passport Careers</h1>
        <p>
          Choose your path. Start small, dream big, and discover jobs & internships tailored to your skills.  
          Every roadmap is a journey — where will you begin?
        </p>
        <div className="hero-buttons">
          <Link className="btn-primary" to="/register">
            Start My Journey
          </Link>
          <Link className="btn-secondary" to="/login">
            Continue My Progress
          </Link>
        </div>
      </div>

      {/* Roadmap Cards */}
      <div className="roadmap-section">
        <h2>📘 Career Roadmaps</h2>
        <p className="subtitle">Click any path to expand and see your journey</p>

        <div className="roadmap-grid">
          {roadmaps.map((r, i) => (
            <div
              key={i}
              className={`roadmap-card ${openIndex === i ? "open" : ""}`}
              onClick={() => toggleOpen(i)}
              style={{ cursor: "pointer", position: "relative" }}
            >
              {/* Trending Badge */}
              {r.trending && (
                <span
                  style={{
                    position: "absolute",
                    top: "12px",
                    right: "12px",
                    background: "linear-gradient(90deg, #f59e0b, #fbbf24)",
                    color: "white",
                    fontSize: "12px",
                    fontWeight: "600",
                    padding: "3px 8px",
                    borderRadius: "12px",
                  }}
                >
                  🔥 Trending
                </span>
              )}

              <h3>{r.title}</h3>
              <p>{r.short}</p>

              {openIndex === i && (
                <>
                  <ul className="roadmap-details">
                    {r.details.map((step, j) => (
                      <li key={j}>✅ {step}</li>
                    ))}
                  </ul>
                  <button
                    className="btn-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/postings?career=${encodeURIComponent(r.title)}`);
                    }}
                  >
                    View {r.title} Opportunities
                  </button>
                </>
              )}

              <p className="expand-hint">
                {openIndex === i ? "▲ Collapse Roadmap" : "▼ Expand Roadmap"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

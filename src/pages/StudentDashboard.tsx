import { useState } from "react";
import Layout from "../components/Layout";
import { loadData, saveData } from "../utils/storage";
import { fetchGitHubProfile } from "../utils/github";

function InvitationsList() {
  const currentUser = loadData("currentUser");
  const invitations = (loadData("invitations") || []).filter(
    (inv: any) => inv.studentEmail === currentUser.email
  );

  const updateStatus = (id: number, status: string) => {
    let allInvites = loadData("invitations") || [];
    allInvites = allInvites.map((inv: any) =>
      inv.id === id ? { ...inv, status } : inv
    );
    saveData("invitations", allInvites);
    window.location.reload(); // 🔄 Simple reload to reflect changes
  };

  return (
    <div className="card" style={{ marginTop: "20px" }}>
      <h3>📩 Invitations</h3>
      {invitations.length === 0 ? (
        <p>No invitations yet.</p>
      ) : (
        invitations.map((inv: any) => (
          <div key={inv.id} style={{ marginBottom: "12px" }}>
            <strong>{inv.jobTitle}</strong> from {inv.recruiterEmail} <br />
            Status: <strong>{inv.status}</strong> <br />
            {inv.status === "Pending" && (
              <>
                <button
                  onClick={() => updateStatus(inv.id, "Accepted")}
                  style={{ marginRight: "8px" }}
                >
                  ✅ Accept
                </button>
                <button onClick={() => updateStatus(inv.id, "Declined")}>
                  ❌ Decline
                </button>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default function StudentDashboard() {
  const user = loadData("currentUser");
  const [username, setUsername] = useState(user.githubUsername || "");
  const [rawScore, setRawScore] = useState(user.rawScore || 0);
  const [proScore, setProScore] = useState(user.professionalScore || 0);
  const [techStack, setTechStack] = useState<string[]>(user.techStack || []);
  const [frameworks, setFrameworks] = useState<string[]>(user.frameworks || []);
  const [loading, setLoading] = useState(false);

  const connectGitHub = async () => {
    if (!username) return alert("Enter your GitHub username!");
    setLoading(true);

    const { rawScore, professionalScore, techStack, frameworks } =
      await fetchGitHubProfile(username);

    setRawScore(rawScore);
    setProScore(professionalScore);
    setTechStack(techStack);
    setFrameworks(frameworks);

    // ✅ Persist changes into localStorage
    let users = loadData("users") || [];
    users = users.map((u: any) =>
      u.email === user.email
        ? {
            ...u,
            githubUsername: username,
            rawScore,
            professionalScore,
            techStack,
            frameworks,
          }
        : u
    );
    saveData("users", users);
    saveData("currentUser", {
      ...user,
      githubUsername: username,
      rawScore,
      professionalScore,
      techStack,
      frameworks,
    });

    setLoading(false);
  };

  return (
    <Layout>
      <div className="card">
        <h2>Student Dashboard</h2>
        <p>
          Welcome, <strong>{user.name}</strong>
        </p>

        {/* GitHub Binding */}
        <input
          placeholder="GitHub Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ marginBottom: "10px" }}
        />
        <button onClick={connectGitHub} disabled={loading}>
          {loading ? "⏳ Fetching..." : "Connect to GitHub"}
        </button>

        {/* Scores and Skills */}
        <h3>Raw Score: {rawScore}</h3>
        <h3>Professional Score: {proScore} / 10</h3>
        <h4>
          Languages: {techStack.length ? techStack.join(", ") : "N/A"}
        </h4>
        <h4>
          Frameworks: {frameworks.length ? frameworks.join(", ") : "N/A"}
        </h4>
      </div>

      {/* Invitations Section */}
      <InvitationsList />
    </Layout>
  );
}

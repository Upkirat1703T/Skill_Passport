import Layout from "../components/Layout";
import { loadData, saveData } from "../utils/storage";

export default function Leaderboard() {
  const users = loadData("users") || [];
  const currentUser = loadData("currentUser");
  const postings = loadData("postings") || [];
  const students = users
    .filter((u: any) => u.role === "student")
    .sort((a:any, b:any) => b.professionalScore - a.professionalScore);

  const sendInvite = (student: any) => {
    if (!currentUser || currentUser.role !== "recruiter") {
      alert("❌ Only recruiters can send invites");
      return;
    }

    let jobTitle = prompt("Enter Job Title (or leave blank to associate with a posting):");
    if (!jobTitle && postings.length > 0) {
      // fallback to first job recruiter posted
      const recruiterJobs = postings.filter((p: any) => p.postedBy === currentUser.email);
      if (recruiterJobs.length > 0) {
        jobTitle = recruiterJobs[0].title;
      } else {
        jobTitle = "General Opportunity";
      }
    }

    let invitations = loadData("invitations") || [];
    const newInvite = {
      id: Date.now(),
      recruiterEmail: currentUser.email,
      studentEmail: student.email,
      studentName: student.name,
      jobTitle,
      status: "Pending",
    };

    invitations.push(newInvite);
    saveData("invitations", invitations);

    alert(`✅ Invitation sent to ${student.name} for ${jobTitle}`);
  };

  return (
    <Layout>
      <h2>🏆 Leaderboard</h2>
      {students.map((s: any, i: number) => (
        <div key={s.email} className="card">
          <h3>#{i + 1} {s.name} ({s.githubUsername || "N/A"})</h3>
          <p><strong>Score:</strong> {s.professionalScore}/10</p>
          <p><strong>Languages:</strong> {s.techStack?.join(", ") || "N/A"}</p>
          <p><strong>Frameworks:</strong> {s.frameworks?.join(", ") || "N/A"}</p>
          {currentUser?.role === "recruiter" && (
            <button onClick={() => sendInvite(s)}>📩 Invite</button>
          )}
        </div>
      ))}
    </Layout>
  );
}

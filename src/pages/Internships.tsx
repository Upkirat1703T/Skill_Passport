import Layout from "../components/Layout";
import { loadData, saveData } from "../utils/storage";

export default function Internships() {
  const user = loadData("currentUser");
  const postings = loadData("postings") || [];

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
    alert("📩 Applied successfully for internship!");
  };

  return (
    <Layout>
      <h2>🎓 Internship Opportunities</h2>
      {postings.filter((p: any) => p.type === "Internship").length === 0 && (
        <p>No internships posted yet.</p>
      )}
      {postings
        .filter((p: any) => p.type === "Internship")
        .map((p: any) => (
          <div key={p.id} className="card">
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <p><strong>Requirements:</strong> {p.requirements}</p>
            <p><strong>Career Role:</strong> {p.careerRole}</p>
            <p><strong>Posted by:</strong> {p.postedBy}</p>
            {user?.role === "student" && (
              <button onClick={() => handleApply(p.id)}>Apply</button>
            )}
          </div>
        ))}
    </Layout>
  );
}

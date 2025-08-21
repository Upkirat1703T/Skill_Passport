import Layout from "../components/Layout";
import { loadData } from "../utils/storage";

export default function Applications() {
  const user = loadData("currentUser");
  const postings = loadData("postings") || [];

  const myApplications = postings.filter((p: any) =>
    p.applicants?.some((a: any) => a.email === user.email)
  );

  return (
    <Layout>
      <h2>📩 My Applications</h2>

      {myApplications.length > 0 ? (
        myApplications.map((p: any) => {
          const myApp = p.applicants.find((a: any) => a.email === user.email);
          return (
            <div key={p.id} className="card">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <p><strong>Requirements:</strong> {p.requirements}</p>
              <p><strong>Posted by:</strong> {p.postedBy}</p>
              <p><strong>Status:</strong> {myApp?.status}</p>
            </div>
          );
        })
      ) : (
        <p>You haven’t applied for any jobs or internships yet.</p>
      )}
    </Layout>
  );
}

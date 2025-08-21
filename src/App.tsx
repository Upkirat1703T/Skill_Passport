import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import Leaderboard from "./pages/Leaderboard";
import Internships from "./pages/Internships";
import Roadmaps from "./pages/Roadmaps";
import Postings from "./pages/Postings";
import Applications from "./pages/Applications";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/recruiter" element={<RecruiterDashboard />} /> {/* ✅ */}
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/roadmaps" element={<Roadmaps />} />
        <Route path="/postings" element={<Postings />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/postings" element={<Postings />} />

      </Routes>
    </BrowserRouter>
  );
}

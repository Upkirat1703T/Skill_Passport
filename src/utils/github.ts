import { Octokit } from "@octokit/core";

// Load token from .env
const GITHUB_TOKEN = import.meta.env.VITE_GITHUB_TOKEN || "";

// Initialize Octokit
const octokit = new Octokit({
  auth: GITHUB_TOKEN || undefined,
});

// Score weights
const techWeights: Record<string, number> = {
  Python: 1.5,
  JavaScript: 1.5,
  TypeScript: 1.5,
  React: 1.5,
  "Node.js": 1.5,
  Go: 1.5,
  Rust: 1.5,
  Kotlin: 1.5,
  Java: 1.2,
  "C#": 1.2,
  Spring: 1.2,
  Angular: 1.2,
  C: 0.8,
  "C++": 0.8,
  PHP: 0.8,
  Ruby: 0.8,
  Perl: 0.8,
};

// Frameworks
const frameworkKeywords: Record<string, string[]> = {
  React: ["react", "next"],
  Angular: ["angular"],
  Vue: ["vue"],
  Express: ["express"],
  Django: ["django"],
  Flask: ["flask"],
  Spring: ["spring"],
  Laravel: ["laravel"],
  Rails: ["rails"],
};

function detectFrameworks(repo: any): Set<string> {
  let fw = new Set<string>();
  const text = `${repo.name || ""} ${repo.description || ""} ${(repo.topics || []).join(" ")}`.toLowerCase();
  for (const [fwName, keywords] of Object.entries(frameworkKeywords)) {
    if (keywords.some((k) => text.includes(k))) fw.add(fwName);
  }
  return fw;
}

// Main function
export const fetchGitHubProfile = async (username: string) => {
  try {
    const response = await octokit.request("GET /users/{username}/repos", {
      username,
      per_page: 5,
      sort: "updated",
      headers: { "X-GitHub-Api-Version": "2022-11-28" },
    });

    const repos = response.data as any[];

    if (!repos || repos.length === 0) {
      throw new Error("❌ No repositories found for this user.");
    }

    let starCount = 0;
    let forkCount = 0;
    let activeRepos = 0;
    let techSet = new Set<string>();
    let frameworkSet = new Set<string>();
    const now = new Date();

    for (const repo of repos) {
      starCount += repo.stargazers_count ?? 0;
      forkCount += repo.forks_count ?? 0;

      const updatedStr = repo.updated_at ?? "";
      const updated = new Date(updatedStr);
      if (!isNaN(updated.getTime()) && (now.getTime() - updated.getTime()) / (1000 * 3600 * 24) < 60) {
        activeRepos++;
      }

      if (repo.language) techSet.add(repo.language);
      detectFrameworks(repo).forEach((fw) => frameworkSet.add(fw));
    }

    const repoCount = repos.length;

    // Simple scoring
    let rawScore = starCount * 0.4 + forkCount * 0.2 + activeRepos * 3;
    if (repoCount >= 5 && repoCount <= 15) rawScore += repoCount * 0.5;

    let multiplier = 1;
    techSet.forEach((t) => {
      if (techWeights[t]) {
        multiplier = Math.max(multiplier, techWeights[t]);
      }
    });
    rawScore *= multiplier;

    let professionalScore = Math.round((rawScore / 100) * 10);
    if (professionalScore > 10) professionalScore = 10;
    if (professionalScore < 0) professionalScore = 0;

    return {
      rawScore: Math.round(rawScore),
      professionalScore,
      techStack: Array.from(techSet),
      frameworks: Array.from(frameworkSet),
    };
  } catch (error: any) {
    console.error("❌ GitHub fetch failed:", error.response?.data || error.message);
    return { rawScore: 0, professionalScore: 0, techStack: [], frameworks: [] };
  }
};

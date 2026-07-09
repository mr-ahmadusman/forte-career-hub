import axiosInstance from "./axiosInstance";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  joinDate: string;
  status: "active" | "blocked";
  role: "user" | "admin";
  resumesAnalyzed: number;
}
export interface JobRole {
  id: string;
  name: string;
  category: string;
  questionsCount: number;
  description: string;
}
export interface AnalyticsPayload {
  totals: { users: number; resumes: number; interviews: number; coverLetters: number };
  dailySignups: Array<{ date: string; count: number }>;
  topRoles: Array<{ role: string; count: number }>;
  atsOverTime: Array<{ date: string; score: number }>;
  interviewCompletion: Array<{ name: string; value: number }>;
}

const mock = <T,>(d: T, ms = 500) => new Promise<T>((r) => setTimeout(() => r(d), ms));

const USERS: AdminUser[] = Array.from({ length: 24 }).map((_, i) => ({
  id: `u${i + 1}`,
  name: [
    "Alex Parker", "Priya Shah", "Marcus Chen", "Elena Rossi", "Jordan Blake",
    "Sara Martinez", "Kenji Tanaka", "Amara Okafor", "Liam O'Brien", "Nia Williams",
    "Diego Santos", "Yuki Tanaka", "Zara Ali", "Noah Fischer", "Isabella Rowe",
    "Rohan Kapoor", "Mila Novak", "Ethan Cole", "Ava Bennett", "Ibrahim Yusuf",
    "Chloe Dubois", "Ryan Walsh", "Sofia Marín", "Tomas Vargas",
  ][i],
  email: `user${i + 1}@example.com`,
  joinDate: `2026-0${(i % 7) + 1}-1${(i % 9) + 1}`,
  status: i % 8 === 0 ? "blocked" : "active",
  role: i === 0 ? "admin" : "user",
  resumesAnalyzed: 2 + ((i * 3) % 20),
}));

const ROLES: JobRole[] = [
  { id: "j1", name: "Frontend Engineer", category: "Engineering", questionsCount: 24, description: "React, TypeScript, CSS, accessibility." },
  { id: "j2", name: "Backend Engineer", category: "Engineering", questionsCount: 28, description: "APIs, databases, distributed systems." },
  { id: "j3", name: "Full-Stack Engineer", category: "Engineering", questionsCount: 30, description: "End-to-end web application development." },
  { id: "j4", name: "Data Scientist", category: "Data", questionsCount: 22, description: "Statistics, ML, Python, SQL." },
  { id: "j5", name: "Product Manager", category: "Product", questionsCount: 20, description: "Roadmapping, prioritization, discovery." },
  { id: "j6", name: "UX Designer", category: "Design", questionsCount: 18, description: "User research, prototyping, systems." },
  { id: "j7", name: "DevOps Engineer", category: "Engineering", questionsCount: 21, description: "CI/CD, Kubernetes, cloud infra." },
  { id: "j8", name: "Mobile Engineer", category: "Engineering", questionsCount: 19, description: "iOS, Android, React Native." },
];

export const adminApi = {
  async getUsers(): Promise<AdminUser[]> {
    return mock(USERS);
  },
  async blockUser(_id: string): Promise<{ ok: true }> {
    return mock({ ok: true });
  },
  async deleteUser(_id: string): Promise<{ ok: true }> {
    return mock({ ok: true });
  },
  async manageJobRoles(): Promise<JobRole[]> {
    return mock(ROLES);
  },
  async getAnalytics(): Promise<AnalyticsPayload> {
    const days = Array.from({ length: 30 }).map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (29 - i));
      return d.toISOString().slice(5, 10);
    });
    return mock({
      totals: { users: 12480, resumes: 34210, interviews: 9120, coverLetters: 6740 },
      dailySignups: days.map((date, i) => ({ date, count: 40 + Math.round(Math.sin(i / 3) * 20 + i * 1.2) })),
      topRoles: ROLES.slice(0, 6).map((r, i) => ({ role: r.name, count: 240 - i * 28 })),
      atsOverTime: days.map((date, i) => ({ date, score: 68 + Math.round(Math.sin(i / 4) * 8 + i * 0.2) })),
      interviewCompletion: [
        { name: "Completed", value: 62 },
        { name: "In Progress", value: 22 },
        { name: "Abandoned", value: 16 },
      ],
    });
  },
  _axios: axiosInstance,
};

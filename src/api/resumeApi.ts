import axiosInstance from "./axiosInstance";

export interface AnalyzeResumeRequest {
  file: File | null;
  jobDescription: string;
}
export interface AnalyzeResumeResponse {
  atsScore: number;
  missingKeywords: string[];
  strengths: string[];
  improvements: string[];
  matchedKeywords: string[];
}
export interface ResumeHistoryItem {
  id: string;
  filename: string;
  jobTitle: string;
  score: number;
  date: string;
}
export interface BuildResumePayload {
  personal: Record<string, string>;
  experience: unknown[];
  education: unknown[];
  skills: string[];
  certifications: unknown[];
  template: string;
}

const mock = <T,>(d: T, ms = 900) => new Promise<T>((r) => setTimeout(() => r(d), ms));

export const resumeApi = {
  async analyzeResume(_req: AnalyzeResumeRequest): Promise<AnalyzeResumeResponse> {
    return mock({
      atsScore: 78,
      missingKeywords: ["Kubernetes", "GraphQL", "CI/CD", "AWS Lambda", "TypeScript generics"],
      matchedKeywords: ["React", "Node.js", "REST APIs", "Agile", "SQL", "Git"],
      strengths: [
        "Strong quantified impact statements in recent experience",
        "Clear reverse-chronological structure and consistent formatting",
        "Relevant tech stack aligned with the job description",
      ],
      improvements: [
        "Add a concise professional summary above experience",
        "Incorporate missing keywords naturally into bullet points",
        "Move certifications section above education",
        "Reduce resume to a single page for mid-level roles",
      ],
    });
  },
  async buildResume(_payload: BuildResumePayload): Promise<{ url: string }> {
    return mock({ url: "#" });
  },
  async getResumeHistory(): Promise<ResumeHistoryItem[]> {
    return mock([
      { id: "r1", filename: "AlexParker_Resume_v3.pdf", jobTitle: "Senior Frontend Engineer", score: 88, date: "2026-07-02" },
      { id: "r2", filename: "AlexParker_Resume_v2.pdf", jobTitle: "Full-Stack Engineer", score: 74, date: "2026-06-24" },
      { id: "r3", filename: "AlexParker_Resume_v1.pdf", jobTitle: "React Developer", score: 66, date: "2026-06-10" },
    ]);
  },
  _axios: axiosInstance,
};

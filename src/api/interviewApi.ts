import axiosInstance from "./axiosInstance";

export interface StartInterviewPayload {
  role: string;
  difficulty: "easy" | "medium" | "hard";
}
export interface InterviewQuestion {
  id: string;
  question: string;
  category: string;
}
export interface SubmitAnswerPayload {
  interviewId: string;
  questionId: string;
  answer: string;
}
export interface InterviewFeedback {
  overallScore: number;
  perQuestion: Array<{ questionId: string; question: string; feedback: string; score: number }>;
  strengths: string[];
  weaknesses: string[];
}

const mock = <T,>(d: T, ms = 800) => new Promise<T>((r) => setTimeout(() => r(d), ms));

const QUESTION_BANK: Record<string, InterviewQuestion[]> = {
  default: [
    { id: "q1", question: "Tell me about yourself and your professional background.", category: "Intro" },
    { id: "q2", question: "Describe a challenging project you shipped and your specific contribution.", category: "Behavioral" },
    { id: "q3", question: "How do you approach debugging a production performance regression?", category: "Technical" },
    { id: "q4", question: "Walk me through how you'd design a rate limiter for a public API.", category: "System Design" },
    { id: "q5", question: "How do you give and receive feedback on a team?", category: "Behavioral" },
  ],
};

export const interviewApi = {
  async startInterview(payload: StartInterviewPayload): Promise<{ interviewId: string; questions: InterviewQuestion[] }> {
    return mock({
      interviewId: "iv_" + Math.random().toString(36).slice(2, 8),
      questions: QUESTION_BANK.default.map((q) => ({ ...q, question: `[${payload.role}] ${q.question}` })),
    });
  },
  async submitAnswer(_payload: SubmitAnswerPayload): Promise<{ ack: true }> {
    return mock({ ack: true }, 500);
  },
  async getInterviewResults(_interviewId: string): Promise<InterviewFeedback> {
    return mock({
      overallScore: 82,
      perQuestion: QUESTION_BANK.default.map((q, i) => ({
        questionId: q.id,
        question: q.question,
        feedback:
          "Solid answer with good structure. Add a concrete metric or outcome to strengthen the impact statement.",
        score: 70 + ((i * 7) % 25),
      })),
      strengths: ["Clear communication", "Structured STAR-format answers", "Strong technical depth on frontend topics"],
      weaknesses: ["Limited system-design detail", "Could quantify outcomes more consistently"],
    });
  },
  _axios: axiosInstance,
};

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Send, RotateCcw, Play } from "lucide-react";
import { ChatBubble } from "../components/ChatBubble";
import { interviewApi, type InterviewFeedback, type InterviewQuestion } from "../api/interviewApi";

export const Route = createFileRoute("/_user/mock-interview")({
  component: MockInterview;
});

type Msg = { sender: "user" | "ai"; text: string; time: string };

const now = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

function MockInterview() {
  const [step, setStep] = useState<"setup" | "chat" | "results">("setup");
  const [role, setRole] = useState("Frontend Engineer");
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("medium");
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [interviewId, setInterviewId] = useState("");
  const [feedback, setFeedback] = useState<InterviewFeedback | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  async function start() {
    const { interviewId, questions } = await interviewApi.startInterview({ role, difficulty });
    setInterviewId(interviewId);
    setQuestions(questions);
    setStep("chat");
    setMsgs([{ sender: "ai", text: `Hi! I'll be running your ${role} mock interview. Ready when you are.`, time: now() }]);
    setTimeout(() => {
      setMsgs((m) => [...m, { sender: "ai", text: questions[0].question, time: now() }]);
    }, 800);
  }

  async function send() {
    if (!input.trim()) return;
    const answer = input.trim();
    setMsgs((m) => [...m, { sender: "user", text: answer, time: now() }]);
    setInput("");
    setTyping(true);
    await interviewApi.submitAnswer({ interviewId, questionId: questions[qIdx].id, answer });
    setTimeout(async () => {
      setTyping(false);
      const next = qIdx + 1;
      if (next >= questions.length) {
        setMsgs((m) => [...m, { sender: "ai", text: "Great — that wraps our session. Generating your feedback now...", time: now() }]);
        const fb = await interviewApi.getInterviewResults(interviewId);
        setFeedback(fb);
        setStep("results");
      } else {
        setQIdx(next);
        setMsgs((m) => [...m, { sender: "ai", text: questions[next].question, time: now() }]);
      }
    }, 1200);
  }

  function restart() {
    setStep("setup");
    setMsgs([]);
    setQIdx(0);
    setFeedback(null);
    toast.info("Interview reset");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#003152]">Mock Interview</h1>
        <p className="text-slate-600">Role-specific practice with per-question feedback.</p>
      </div>

      {step === "setup" && (
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-md">
          <h2 className="font-display text-xl font-semibold text-[#003152]">Set up your interview</h2>
          <div className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-semibold text-[#003152]">Job role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full rounded-xl border border-azure-light bg-white px-4 py-3 text-sm">
                {["Frontend Engineer", "Backend Engineer", "Full-Stack Engineer", "Data Scientist", "Product Manager", "UX Designer", "DevOps Engineer", "Mobile Engineer"].map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-[#003152]">Difficulty</label>
              <div className="flex gap-2">
                {(["easy", "medium", "hard"] as const).map((d) => (
                  <button key={d} onClick={() => setDifficulty(d)} className={`flex-1 rounded-xl border px-3 py-2 text-sm font-semibold capitalize ${difficulty === d ? "border-[#003152] bg-[#003152] text-white" : "border-azure-light bg-white text-[#003152] hover:bg-[#ADDFF1]/40"}`}>{d}</button>
                ))}
              </div>
            </div>
            <button onClick={start} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#003152] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0a4a73]">
              <Play className="h-4 w-4" /> Start interview
            </button>
          </div>
        </div>
      )}

      {step === "chat" && (
        <div className="rounded-2xl bg-white shadow-md">
          <div className="flex items-center justify-between border-b border-azure-light/40 px-5 py-3">
            <div>
              <div className="font-semibold text-[#003152]">{role} · <span className="text-xs uppercase text-slate-500">{difficulty}</span></div>
              <div className="text-xs text-slate-500">Question {Math.min(qIdx + 1, questions.length)} of {questions.length}</div>
            </div>
            <button onClick={restart} className="inline-flex items-center gap-1 rounded-lg border border-azure-light px-3 py-1.5 text-xs font-semibold text-[#003152] hover:bg-azure-soft">
              <RotateCcw className="h-3 w-3" /> Restart
            </button>
          </div>
          <div ref={scrollRef} className="max-h-[520px] space-y-4 overflow-y-auto p-5">
            {msgs.map((m, i) => (<ChatBubble key={i} sender={m.sender} text={m.text} timestamp={m.time} />))}
            {typing && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <div className="flex gap-1">
                  {[0, 0.15, 0.3].map((d) => (
                    <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-[#003152]" style={{ animationDelay: `${d}s` }} />
                  ))}
                </div>
                AI is typing...
              </div>
            )}
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); send(); }}
            className="flex gap-2 border-t border-azure-light/40 p-4"
          >
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your answer..." className="flex-1 rounded-xl border border-azure-light bg-azure-soft px-4 py-3 text-sm outline-none focus:border-[#003152]" />
            <button className="inline-flex items-center gap-1 rounded-xl bg-[#003152] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0a4a73]">
              <Send className="h-4 w-4" /> Send
            </button>
          </form>
        </div>
      )}

      {step === "results" && feedback && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl azure-gradient p-6 text-white shadow-md">
              <div className="text-xs uppercase tracking-widest text-white/70">Overall score</div>
              <div className="mt-2 font-display text-6xl font-bold">{feedback.overallScore}</div>
              <div className="mt-2 text-sm text-white/80">Strong performance — you nailed the behavioral segments.</div>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-md">
              <h3 className="font-display text-base font-semibold text-emerald-700">Strengths</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                {feedback.strengths.map((s) => <li key={s} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500" /> {s}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-md">
              <h3 className="font-display text-base font-semibold text-amber-700">Weaknesses</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                {feedback.weaknesses.map((s) => <li key={s} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-500" /> {s}</li>)}
              </ul>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-md">
            <h3 className="mb-3 font-display text-lg font-semibold text-[#003152]">Per-question feedback</h3>
            <div className="space-y-3">
              {feedback.perQuestion.map((q) => (
                <div key={q.questionId} className="rounded-xl border border-azure-light/60 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="text-sm font-semibold text-[#003152]">{q.question}</div>
                    <div className="rounded-full bg-[#ADDFF1] px-2.5 py-0.5 text-xs font-bold text-[#003152]">{q.score}/100</div>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{q.feedback}</p>
                </div>
              ))}
            </div>
          </div>
          <button onClick={restart} className="inline-flex items-center gap-2 rounded-xl bg-[#003152] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0a4a73]">
            <RotateCcw className="h-4 w-4" /> Try again
          </button>
        </div>
      )}
    </div>
  );
}
